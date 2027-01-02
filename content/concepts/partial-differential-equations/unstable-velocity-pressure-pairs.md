---
title: 불안정한 속도–압력 쌍
title_en: Unstable Velocity–Pressure Pairs
aliases: [불안정한 속도-압력 쌍, 하한-상한 조건을 어기는 유한요소, 잠김 현상, 거짓 압력 모드, P1-P0 요소, Q1-P0 요소, P1-P1 요소, unstable velocity-pressure pairs, locking, spurious pressure modes, equal-order interpolation]
kind: theorem
field: partial-differential-equations
msc: ["65N30", "76D07", "76M10"]
level: grad
summary: "스토크스 방정식에서 속도와 압력의 어림 공간을 아무렇게나 고르면 안 된다는 것을 정사각형의 고른 격자에서 증명한다. 연속인 일차 속도와 조각마다 상수인 압력에서는 발산이 0 인 속도가 0 뿐이고, 네모 칸의 쌍일차 속도에는 바둑판 압력이, 속도와 압력을 같은 일차 요소로 두면 세 값을 되풀이하는 압력이 보이지 않는다."
requires: [linear-finite-elements-on-triangles, saddle-point-problem-and-brezzi-theorem, staggered-grid-and-checkerboard-pressure, crouzeix-raviart-element-for-stokes, sobolev-space-h1-zero, vanishing-boundary-values-criterion, weak-derivatives-of-classical-functions]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "9.2절, 정리 9.2 의 앞과 뒤의 설명 (pp.69–70)"
    checked: original
    note: "출처는 이산 하한-상한 조건이 원래의 조건에서 저절로 나오지 않으며 두 어림 공간을 서로 맞추어 골라야 한다고 설명한다. 이 항목의 세 쌍에 대한 진술과 증명은 이 사이트에서 썼다."
  - ref: rosilho-de-souza-projection-methods
    loc: "4.1.1절 (pp.35–36)"
    checked: original
    note: "출처는 차분법에서 나타나는 바둑판 모양의 압력을 설명한다. (3)의 압력은 네모 칸의 유한요소에서 나타나는 같은 무늬이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N \ge 2$는 자연수, $h = 1/N$, $\Omega = (0, 1)^2$이다. $0 \le i, j \le N$인 정수에 대한 점 $(ih, jh)$를 꼭짓점 $(i, j)$라 하고, $0 < i, j < N$이면 안쪽 꼭짓점이라 한다. $0 \le i, j \le N - 1$일 때 네 꼭짓점 $(i, j)$, $(i + 1, j)$, $(i, j + 1)$, $(i + 1, j + 1)$이 만드는 정사각형을 칸 $(i, j)$라 한다. 모든 칸을 왼쪽 아래와 오른쪽 위를 잇는 대각선으로 나눈 [[linear-finite-elements-on-triangles|격자 삼각형 분할]]을 $\mathcal{T}$라 하고, 그 항목의 공간 $W_{\mathcal{T}}$(연속이고 삼각형마다 일차식이며 $\partial\Omega$에서 $0$인 함수)를 쓴다.

유한차원 공간 $X_h \subseteq \mathbf{H}^1_0(\Omega)^2$와 평균이 $0$인 원소로 된 유한차원 공간 $M_h \subseteq \mathbf{L}^2(\Omega)$에 대하여, 모든 $v \in X_h$에서 $\langle q, \operatorname{div}v \rangle = 0$인 $0 \ne q \in M_h$를 이 쌍의 **보이지 않는 압력**이라 하자. 그런 $q$가 있으면 이산 하한-상한 조건은 어떤 양수로도 성립하지 않는다([[saddle-point-problem-and-brezzi-theorem|안장점 문제와 브레치의 정리]]의 (5)).

다음이 성립한다.

1. (**잠김**) $v \in W_{\mathcal{T}}^2$가 모든 삼각형 $K \in \mathcal{T}$에서 $\int_{K^\circ}\operatorname{div}v = 0$이면 $v = 0$이다.
2. (**압력이 너무 많다**) $X_h = W_{\mathcal{T}}^2$이고 $M_h$가 삼각형마다 상수이고 평균이 $0$인 압력 전체이면, 보이지 않는 압력과 $0$으로 된 공간은 정확히 $4N - 3$차원이다. 이 쌍에서 속도의 어림은 힘이 무엇이든 $0$이다. 곧 $u_h \in X_h$가 모든 $q \in M_h$에서 $\langle q, \operatorname{div}u_h \rangle = 0$이면 $u_h = 0$이다.
3. (**바둑판 압력**) $X_h$는 두 성분이 모두 $\overline{\Omega}$에서 연속이고 칸마다 $c_0 + c_1x_1 + c_2x_2 + c_3x_1x_2$의 꼴이며 $\partial\Omega$에서 $0$인 함수 전체이고, $M_h$는 칸마다 상수이고 평균이 $0$인 압력 전체라 하자. $q \in M_h$가 모든 $v \in X_h$에서 $\langle q, \operatorname{div}v \rangle = 0$인 것은 정확히, $q$의 칸 $(i, j)$에서의 값이 $i + j$의 홀짝만으로 정해질 때이다. 이런 $q$ 전체는 $1$차원이다.
4. (**같은 일차 요소**) $X_h = W_{\mathcal{T}}^2$이고 $M_h$가 $\overline{\Omega}$에서 연속이고 삼각형마다 일차식이며 평균이 $0$인 함수 전체라 하자. 세 수 $g_0$, $g_1$, $g_2$를 정하고, 꼭짓점 $(i, j)$에서의 값이 $i + j$를 $3$으로 나눈 나머지 $r$에 대한 $g_r$인 연속이고 삼각형마다 일차식인 함수를 $q$라 하면, 모든 $v \in X_h$에서 $\int_\Omega q\operatorname{div}v = 0$이다. 따라서 이 쌍에는 보이지 않는 압력이 있고 그 공간은 적어도 $2$차원이다.
:::

:::english
Let $N \ge 2$, $h = 1/N$ and $\Omega = (0, 1)^2$. The point $(ih, jh)$ with $0 \le i, j \le N$ is the vertex $(i, j)$, interior if $0 < i, j < N$. For $0 \le i, j \le N - 1$ the square with vertices $(i, j)$, $(i + 1, j)$, $(i, j + 1)$, $(i + 1, j + 1)$ is the cell $(i, j)$. Let $\mathcal{T}$ be the triangulation cutting every cell along the diagonal from lower left to upper right, and $W_{\mathcal{T}}$ the space of continuous functions, affine on each triangle and $0$ on $\partial\Omega$.

For finite-dimensional spaces $X_h \subseteq \mathbf{H}^1_0(\Omega)^2$ and $M_h \subseteq \mathbf{L}^2(\Omega)$, the latter consisting of elements of mean $0$, an **invisible pressure** of the pair is some $0 \ne q \in M_h$ with $\langle q, \operatorname{div}v \rangle = 0$ for all $v \in X_h$. If there is one, the discrete inf-sup condition holds with no positive constant.

1. (Locking) If $v \in W_{\mathcal{T}}^2$ satisfies $\int_{K^\circ}\operatorname{div}v = 0$ on every triangle $K \in \mathcal{T}$, then $v = 0$.
2. (Too many pressures) Let $X_h = W_{\mathcal{T}}^2$ and let $M_h$ consist of all pressures constant on each triangle with mean $0$. The invisible pressures together with $0$ form a space of dimension exactly $4N - 3$. The approximate velocity of this pair is $0$ whatever the force: if $u_h \in X_h$ and $\langle q, \operatorname{div}u_h \rangle = 0$ for all $q \in M_h$, then $u_h = 0$.
3. (Checkerboard pressure) Let $X_h$ consist of all fields whose two components are continuous on $\overline{\Omega}$, of the form $c_0 + c_1x_1 + c_2x_2 + c_3x_1x_2$ on each cell and $0$ on $\partial\Omega$, and $M_h$ of all pressures constant on each cell with mean $0$. Then $q \in M_h$ satisfies $\langle q, \operatorname{div}v \rangle = 0$ for all $v \in X_h$ if and only if its value on the cell $(i, j)$ depends only on the parity of $i + j$. These $q$ form a space of dimension $1$.
4. (Equal linear elements) Let $X_h = W_{\mathcal{T}}^2$ and let $M_h$ consist of all continuous functions, affine on each triangle, with mean $0$. For numbers $g_0$, $g_1$, $g_2$ let $q$ be the continuous function, affine on each triangle, whose value at the vertex $(i, j)$ is $g_r$, where $r$ is the remainder of $i + j$ modulo $3$. Then $\int_\Omega q\operatorname{div}v = 0$ for all $v \in X_h$. Hence this pair has invisible pressures, and they span a space of dimension at least $2$.
:::

## 직관

압력은 속도에 거는 제약의 개수를 정합니다. 삼각형마다 압력을 하나씩 두면 삼각형마다 "나가는 양이 $0$"이라는 식이 하나씩 생깁니다. 연속인 일차 속도의 미지수는 안쪽 꼭짓점마다 둘이라 모두 $2(N - 1)^2$개인데, 식은 하나가 나머지에서 나오는 것을 빼도 $2N^2 - 1$개입니다. 식이 더 많으니 속도가 움직일 여지가 없습니다. (1)은 정말로 $0$만 남는다는 것을 보입니다. 아무리 세게 밀어도 계산 속의 유체가 꿈쩍하지 않으므로 잠김이라 부릅니다.

개수가 맞는다고 끝나는 것은 아닙니다. (3)의 네모 칸에서는 속도가 $2(N - 1)^2$개, 압력이 $N^2 - 1$개라 $N$이 크면 속도가 넉넉합니다. 그런데도 바둑판처럼 번갈아 놓은 압력은 안쪽 꼭짓점 하나를 에워싼 네 칸에서 서로 지워져 아무 속도도 밀지 못합니다. [[staggered-grid-and-checkerboard-pressure|엇갈린 격자와 바둑판 압력]]에서 본 무늬가 유한요소에서 다시 나타난 것입니다.

(4)는 가장 손쉬운 선택, 곧 속도와 압력을 같은 함수로 어림하는 것이 왜 안 되는지를 말합니다. 대각선을 한 방향으로만 그으면 모든 삼각형의 세 꼭짓점이 $i + j$를 $3$으로 나눈 나머지 $0$, $1$, $2$를 하나씩 가집니다. 이 세 무리에 아무 값이나 주어도 꼭짓점 둘레의 여섯 삼각형에서 기울기의 합이 $0$이 됩니다.

고치는 길은 둘입니다. 속도를 늘리거나 압력을 줄여 조건을 맞추는 것이 하나이고, 자유도를 변으로 옮긴 [[crouzeix-raviart-element-for-stokes|크루제–라비아르 요소]]가 그 예입니다. 다른 하나는 방정식에 작은 항을 더해 보이지 않는 압력에 벌을 주는 것입니다.

:::figure{name="unstable-velocity-pressure-pairs" alt="왼쪽은 더하기와 빼기가 바둑판처럼 번갈아 놓인 네모 칸이고, 오른쪽은 대각선으로 나눈 격자의 꼭짓점에 동그라미, 네모, 세모가 되풀이되는 그림이다. 두 그림에 안쪽 꼭짓점 하나를 둘러싼 네 칸과 여섯 삼각형이 굵은 테두리로 표시되어 있다."}
왼쪽은 (3)의 쌍, 오른쪽은 (4)의 쌍의 보이지 않는 압력입니다. 더하기와 빼기는 저마다 한 값을, $g_0$, $g_1$, $g_2$는 꼭짓점의 압력을 나타냅니다. 굵은 테두리는 고른 꼭짓점의 모자 함수가 $0$이 아닌 곳입니다. 어느 안쪽 꼭짓점을 골라도 압력의 몫이 서로 지워져 속도를 밀지 못합니다.
:::

## 증명

:::idea
(1)은 발산의 식을 아래 줄부터 한 줄씩 풀면 된다. (2)는 차원을 센다. (3)과 (4)는 안쪽 꼭짓점 하나의 모자 함수에 압력을 시험해 식을 적는다.
:::

:::hint
아래 삼각형의 식에는 $v$의 위아래 차가, 위 삼각형의 식에는 $u$의 윗줄의 차가 나온다. 아랫줄의 값이 모두 $0$이면 무엇이 남는가?
:::

:::hint
(4)에서는 부분적분하여 $q$의 기울기를 꼭짓점 둘레의 여섯 삼각형에서 더하라. 가로 방향의 차는 네 쌍의 이웃에서 나온다.
:::

:::proof
**(1).** $v = (v_1, v_2)$의 꼭짓점의 값을 $a_{i,j} = v_1(ih, jh)$, $b_{i,j} = v_2(ih, jh)$로 쓴다. 칸 $(i, j)$의 아래 삼각형의 꼭짓점은 $(i, j)$, $(i + 1, j)$, $(i + 1, j + 1)$이고 위 삼각형의 꼭짓점은 $(i, j)$, $(i, j + 1)$, $(i + 1, j + 1)$이다. 발산은 삼각형마다 상수이므로 $h$를 곱해 적으면 가정은 모든 칸에서
$$
\begin{aligned}
&a_{i+1,j} - a_{i,j} \\
&\quad + b_{i+1,j+1} - b_{i+1,j} = 0, \\
&a_{i+1,j+1} - a_{i,j+1} \\
&\quad + b_{i,j+1} - b_{i,j} = 0
\end{aligned}
$$
이라는 것이다. $j$에 대한 귀납으로 모든 $i$에서 $a_{i,j} = b_{i,j} = 0$임을 보인다. $j = 0$이면 경계의 값이다. $j$에서 성립한다고 하자. 첫 식에서 $0 \le i \le N - 1$일 때 $b_{i+1,j+1} = 0$이고 $b_{0,j+1} = 0$은 경계의 값이다. 그러면 둘째 식은 $a_{i+1,j+1} = a_{i,j+1}$이 되고 $a_{0,j+1} = 0$이므로 모두 $0$이다.

**(2).** $v \in X_h$이면 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)를 상수함수와 함께 써서 $\int_\Omega\operatorname{div}v = 0$이다. 따라서 $\operatorname{div}$는 $X_h$에서 $M_h$로 가는 선형사상이고 (1)에 의해 단사이다. 보이지 않는 압력과 $0$은 그 상의 직교 여공간이다. 안쪽 꼭짓점은 $(N - 1)^2$개이고 삼각형은 $2N^2$개이므로 그 차원은
$$
\begin{aligned}
&\dim M_h - \dim X_h \\
&\quad = 2N^2 - 1 - 2(N - 1)^2 \\
&\quad = 4N - 3
\end{aligned}
$$
이다. $u_h$가 둘째 문장의 가정을 만족하면 $q = \operatorname{div}u_h \in M_h$를 넣어 $\lVert \operatorname{div}u_h \rVert = 0$을 얻고, (1)에 의해 $u_h = 0$이다.

**(3).** 칸 위에서 이런 함수는 네 꼭짓점의 값으로 정해지고 변 위에서는 두 끝의 값으로 정해지는 일차식이다. 그래서 안쪽 꼭짓점 $P = (i, j)$마다 $P$에서 $1$이고 나머지 꼭짓점에서 $0$인 함수 $\varphi_P$가 있고, $X_h$의 원소는 $(\varphi_P, 0)$과 $(0, \varphi_P)$의 일차결합이다. 이 함수들이 $\mathbf{H}^1_0(\Omega)$의 원소를 주고 약한 도함수가 칸마다의 도함수라는 것은 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)이다. $P$를 에워싼 네 칸에서 $\partial_1\varphi_P$의 적분은 왼쪽 두 칸에서 $\tfrac{h}{2}$, 오른쪽 두 칸에서 $-\tfrac{h}{2}$이다. $q$의 칸 $(i, j)$에서의 값을 $q_{i,j}$로 쓰면 $\langle q, \partial_1\varphi_P \rangle = 0$은
$$
q_{i-1,j-1} + q_{i-1,j} = q_{i,j-1} + q_{i,j}
$$
이고, $\langle q, \partial_2\varphi_P \rangle = 0$은
$$
q_{i-1,j-1} + q_{i,j-1} = q_{i-1,j} + q_{i,j}
$$
이다. 두 식을 더하고 빼면 $q_{i-1,j-1} = q_{i,j}$, $q_{i-1,j} = q_{i,j-1}$과 같다. 곧 꼭짓점 하나만 함께 가지는 두 칸에서 값이 같다는 것이다. 이런 이웃을 따라가면 $i + j$의 홀짝이 같은 칸은 모두 이어지므로 $q$의 값은 홀짝만으로 정해진다. 거꾸로 홀짝으로 정해진 값은 두 식을 만족한다.

홀짝마다 수를 하나씩 정한 함수는 $2$차원이고 평균이 $0$이라는 식이 하나 있다. 상수 $1$은 이 식을 만족하지 않으므로 $1$차원이 남는다.

**(4).** $q$는 연속이고 삼각형마다 일차식이므로 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)에 의해 $\mathbf{H}^1(\Omega)$의 원소를 주고 약한 도함수는 삼각형마다의 도함수이다. 안쪽 꼭짓점 $P = (i, j)$의 모자 함수 $\varphi_P$에 대하여 공간 𝐇¹₀(Ω)의 (5)에 의해
$$
\begin{aligned}
\int_\Omega q\,\partial_k\varphi_P &= -\int_\Omega\varphi_P\,\partial_kq \\
&= -\frac{h^2}{6}\sum_K\partial_kq|_K
\end{aligned}
$$
이다. 합은 $P$를 꼭짓점으로 가지는 여섯 삼각형에 걸친 것이고, 모자 함수의 삼각형 위의 적분이 넓이 $\tfrac{h^2}{2}$의 $\tfrac13$이라는 것을 썼다. 꼭짓점의 값을 $q(i, j)$로 쓴다. $k = 1$일 때 여섯 삼각형의 가로 변은 $(i - 1, j)$와 $(i, j)$를 잇는 것이 두 번, $(i, j)$와 $(i + 1, j)$를 잇는 것이 두 번, $(i - 1, j - 1)$과 $(i, j - 1)$을 잇는 것과 $(i, j + 1)$과 $(i + 1, j + 1)$을 잇는 것이 한 번씩이다. 따라서 합의 $h$배는
$$
\begin{aligned}
&2\bigl(q(i + 1, j) - q(i - 1, j)\bigr) \\
&\quad + q(i, j - 1) - q(i - 1, j - 1) \\
&\quad + q(i + 1, j + 1) - q(i, j + 1)
\end{aligned}
$$
이다. $q$의 값은 $s = i + j$를 $3$으로 나눈 나머지로 정해지므로 $g(s)$로 쓰면 이것은
$$
\begin{aligned}
&2\bigl(g(s + 1) - g(s - 1)\bigr) \\
&\quad + g(s - 1) - g(s - 2) \\
&\quad + g(s + 2) - g(s + 1)
\end{aligned}
$$
이다. $g(s - 2) = g(s + 1)$이고 $g(s + 2) = g(s - 1)$이므로 합은 $0$이다. 분할은 두 좌표를 바꾸어도 같으므로 $k = 2$에서도 $0$이다. $X_h$의 원소는 모자 함수의 일차결합이므로 모든 $v \in X_h$에서 적분이 $0$이다.

$N \ge 2$이면 세 나머지가 모두 꼭짓점에 나타나므로 이런 $q$ 전체는 $3$차원이다. 평균이 $0$인 것만 남기면, 상수 $1$의 평균이 $0$이 아니므로 $2$차원이다.
:::

## 예시와 반례

:::example[두 칸씩 나눈 정사각형]
$N = 2$이면 안쪽 꼭짓점은 가운데 하나이고 일차 속도의 미지수는 $a$, $b$ 둘입니다. 칸 $(0, 0)$의 아래 삼각형의 식은 $b = 0$, 위 삼각형의 식은 $a = 0$입니다. 삼각형 여덟 개 가운데 둘만 보아도 잠깁니다. 평균이 $0$인 압력은 $7$차원이므로 보이지 않는 압력은 $7 - 2 = 5 = 4 \cdot 2 - 3$차원입니다.
:::

:::example[계산한 개수]
행렬의 계수를 계산해 얻은, 상수를 빼고 센 보이지 않는 압력의 공간의 차원입니다.

| $N$ | (2)의 쌍 | (3)의 쌍 | (4)의 쌍 |
|---|---|---|---|
| $2$ | $5$ | $1$ | $6$ |
| $3$ | $9$ | $1$ | $7$ |
| $4$ | $13$ | $1$ | $7$ |
| $6$ | $21$ | $1$ | $7$ |

(4)의 쌍에는 진술에 적은 $2$차원보다 많은 압력이 숨어 있습니다.
:::

:::counterexample[미지수의 개수만 보고 고르기]
(3)의 쌍에서 $N = 10$이면 속도의 미지수는 $162$개이고 압력은 $99$차원입니다. 속도가 훨씬 많지만 바둑판 압력은 그대로 있습니다. 개수의 비교는 (2)처럼 안 되는 쌍을 걸러 낼 뿐이고, 되는 쌍이라는 증거는 아닙니다.
:::

## 확인 질문

:::check[(3)에서 $N$이 홀수이면 $i + j$가 짝수인 칸에서 $1$, 홀수인 칸에서 $-1$인 압력은 $M_h$에 드는가?]
들지 않습니다. 짝수인 칸이 하나 더 많아 평균이 $1/N^2$입니다. 거기서 상수 $1/N^2$을 빼면 $M_h$에 들고, 상수를 빼도 홀짝으로 정해지는 것은 그대로이므로 여전히 보이지 않는 압력입니다.
:::

:::check[(2)의 쌍으로 계산한 $u_h$가 $0$이라면 방정식의 어느 식이 그 힘을 받아 내는가?]
$u_h = 0$이면 첫째 식은 $-\langle p_h, \operatorname{div}v \rangle = F(v)$입니다. $\operatorname{div}$가 $X_h$에서 단사이므로 모든 $F$에 대해 이런 $p_h$가 있습니다. 압력이 힘을 모두 받아 내고, 그 압력은 보이지 않는 압력만큼 정해지지 않습니다.
:::

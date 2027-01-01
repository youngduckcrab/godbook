---
title: 정칙 M-행렬
title_en: Nonsingular M-Matrices
aliases: [M-행렬, 비특이 M-행렬, 엠행렬, nonsingular M-matrix, M-matrix, inverse-nonnegative Z-matrix]
kind: theorem
field: linear-algebra
msc: ["15B48", "15A18", "92D30"]
level: undergrad
proof: full
summary: "대각성분이 아닌 성분이 모두 0 이하인 행렬에서, 역행렬의 성분이 모두 0 이상인 것, 특성다항식의 근의 실수부가 모두 양수인 것, 스펙트럼 반지름으로 적은 조건, 양의 벡터 하나로 확인하는 조건이 서로 같음을 증명한다. 이런 행렬을 정칙 M-행렬이라 하고, 성분이나 대각성분을 키울 때 역행렬이 어떻게 줄어드는지를 어림한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, infimum-exists, matrix, matrix-product, matrix-vector-product, modulus-of-complex-number, complex-field, stochastic-matrix, componentwise-order-on-rn, spectral-radius, invertible-matrix, complex-roots-of-characteristic-polynomial, transpose, powers-of-a-matrix-and-spectral-radius, neumann-series-of-a-matrix, comparison-of-perron-roots, eigenvalues-of-complexified-real-matrix, eigenvalue-over-a-field, induced-matrix-norm, inverse-matrix-properties]
sources:
  - ref: segovia-petri-nets-epidemiology
    loc: "4.1절 Definition 27, Lemma 28, Proposition 29 의 증명 (p.26)"
    checked: original
    note: "Definition 27 은 B 의 성분이 0 이상이고 s 가 B 의 스펙트럼 반지름 이상인 A = sI − B 를 M-matrix 라 한다. 등호를 허용하므로 역행렬이 없는 행렬도 들어간다. 이 항목의 (가)는 등호를 뺀 것이고 출처가 nonsingular M-matrix 라 부르는 것이다. Proposition 29 의 증명은 정칙 M-행렬과 같은 말인 조건 50개가 있는 책을 가리키고, 그 가운데 AD 의 행 합이 모두 양수인 양의 대각행렬 D 가 있다는 조건을 든다. D 의 대각성분을 x 로 적으면 이것이 이 항목의 (라)이다. 이 항목은 네 조건이 같은 말임을 페론 근의 비교와 노이만 급수로 증명한다. 반례 '경계에 있는 행렬' 은 Definition 27 에서 등호가 성립하는 행렬이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$이 자연수이고 $V$가 $n \times n$ 실행렬이며, $i \ne j$인 모든 $i$, $j$에서 $v_{i,j} \le 0$이라 하자. 행렬의 $A \le B$, $A \ge O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 성분별 순서이고, $\mathbb{R}^n$의 $x \le y$, $x < y$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다. $\operatorname{spr}$은 [[spectral-radius|스펙트럼 반지름]], 역행렬은 [[invertible-matrix|가역행렬과 역행렬]], 특성다항식의 복소수 근은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]], 전치행렬 $V^T$는 [[transpose|전치행렬]]의 것이다. 다음이 성립한다.

1. (같은 말) 다음 넷은 서로 같은 말이다.
   - (가) 실수 $s$와 $B \ge O$인 $n \times n$ 행렬 $B$가 있어 $V = sI_n - B$이고 $\operatorname{spr}(B) < s$이다.
   - (나) $V$는 가역이고 $V^{-1} \ge O$이다.
   - (다) $V$의 특성다항식의 모든 복소수 근 $c$에서 $0 < \operatorname{Re} c$이다.
   - (라) $x > 0$이고 $Vx > 0$인 $x \in \mathbb{R}^n$이 있다.

   대각성분이 아닌 성분이 모두 $0$ 이하이고 이 가운데 하나(따라서 모두)를 만족하는 정사각 실행렬을 **정칙 M-행렬**(nonsingular M-matrix)이라 한다.

아래에서 $V$는 정칙 M-행렬이다.

2. (모든 큰 $s$) 실수 $s$가 모든 $i$에서 $v_{i,i} \le s$이면 $sI_n - V \ge O$이고 $\operatorname{spr}(sI_n - V) < s$이다.
3. (대각성분, 전치, 더 큰 행렬)
   - (i) 모든 $i$에서 $0 < v_{i,i}$이고, $V^T$도 정칙 M-행렬이다.
   - (ii) $W$가 $n \times n$ 실행렬이고 대각성분이 아닌 성분이 모두 $0$ 이하이며 $V \le W$이면, $W$도 정칙 M-행렬이고 $W^{-1} \le V^{-1}$이다. 특히 $0 \le t$인 모든 실수 $t$에서 $V + tI_n$은 정칙 M-행렬이다.
4. (대각에 더하기) $t$가 양수이고, 실수 $s$가 모든 $i$에서 $v_{i,i} + t \le s$이면
   $$
   \begin{aligned}
   V^{-1} - t(V^{-1})^2 &\le (V + tI_n)^{-1} \\
   &\le \Bigl(1 - \frac{t}{s}\Bigr)V^{-1}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number and $V$ an $n \times n$ real matrix with $v_{i,j} \le 0$ for all $i$, $j$ with $i \ne j$. The relations $A \le B$, $A \ge O$ for matrices are the componentwise order of the entry on probability vectors and transition matrices, and $x \le y$, $x < y$ in $\mathbb{R}^n$ are the componentwise order on $\mathbb{R}^n$. $\operatorname{spr}$ is the spectral radius, inverse matrices are those of the entry on invertible matrices, the complex roots of the characteristic polynomial are those of the entry of that name, and $V^T$ is the transpose. Then the following hold.

1. (Equivalent conditions) The following four are equivalent.
   - (a) There are a real $s$ and an $n \times n$ matrix $B$ with $B \ge O$ such that $V = sI_n - B$ and $\operatorname{spr}(B) < s$.
   - (b) $V$ is invertible and $V^{-1} \ge O$.
   - (c) $0 < \operatorname{Re} c$ for every complex root $c$ of the characteristic polynomial of $V$.
   - (d) There is $x \in \mathbb{R}^n$ with $x > 0$ and $Vx > 0$.

   A square real matrix whose off-diagonal entries are all at most $0$ and which satisfies one (hence all) of these is called a **nonsingular M-matrix**.

Below, $V$ is a nonsingular M-matrix.

2. (Every large $s$) If a real $s$ satisfies $v_{i,i} \le s$ for all $i$, then $sI_n - V \ge O$ and $\operatorname{spr}(sI_n - V) < s$.
3. (Diagonal entries, transpose, larger matrices)
   - (i) $0 < v_{i,i}$ for all $i$, and $V^T$ is also a nonsingular M-matrix.
   - (ii) If $W$ is an $n \times n$ real matrix whose off-diagonal entries are all at most $0$ and $V \le W$, then $W$ is also a nonsingular M-matrix and $W^{-1} \le V^{-1}$. In particular $V + tI_n$ is a nonsingular M-matrix for every real $t$ with $0 \le t$.
4. (Adding to the diagonal) If $t$ is positive and a real $s$ satisfies $v_{i,i} + t \le s$ for all $i$, then
   $$
   \begin{aligned}
   V^{-1} - t(V^{-1})^2 &\le (V + tI_n)^{-1} \\
   &\le \Bigl(1 - \frac{t}{s}\Bigr)V^{-1}.
   \end{aligned}
   $$
:::

## 직관

여러 칸에 사람이 나뉘어 있고, 칸 사이를 옮겨 다니거나 아주 나간다고 합시다. $y_j$가 $j$번째 칸의 수이고 $y' = -Vy$라 하면, 대각성분 $v_{j,j}$는 $j$번째 칸을 떠나는 비율이고, 대각 밖의 $-v_{i,j}$는 $j$번째 칸에서 $i$번째 칸으로 옮겨 가는 비율입니다. 옮기는 비율은 음수가 아니므로 $V$의 대각 밖 성분은 $0$ 이하입니다.

새로 들어오는 사람이 없을 때 모든 칸이 결국 비는가를 물으면 답은 (다)입니다. $y' = -Vy$의 해가 모두 $0$으로 가려면 $-V$의 근의 실수부가 모두 음수여야 합니다. 그때 $V^{-1}$의 $(i, j)$ 성분은 $j$번째 칸에서 출발한 한 사람이 나갈 때까지 $i$번째 칸에서 보내는 평균 시간으로 읽을 수 있습니다. 시간은 음수가 아니므로 (나)가 나옵니다.

(라)는 손으로 확인하기 가장 쉬운 조건입니다. 칸마다 알맞은 무게 $x_i$를 주어 $Vx$의 성분이 모두 양수가 되는지만 보면 됩니다. 모든 무게가 $1$일 때 되는 경우가 각 행의 합이 모두 양수인 경우입니다.

## 증명

:::idea
(가)에서 (나)는 노이만 급수, (나)에서 (라)는 $x = V^{-1}\mathbf{1}$, (라)에서 (가)는 페론 근의 비교이다. (가)에서 (다)는 근을 $s$만큼 옮겨 본다. (다)에서 (나)가 남는데, $V$에 큰 $tI_n$을 더하면 (라)가 분명하므로 $t$를 $0$까지 줄여 가며 (라)가 깨질 수 없음을 보인다.
:::

:::hint
(라)의 $x$에 대하여 $(sI_n - V)x$와 $sx$를 견주어 보라.
:::

:::hint
$V + tI_n$이 (라)를 만족하는 $t$ 전체의 하한을 $t_0$이라 하자. $V + t_0I_n$은 왜 가역인가? 그 역행렬은 왜 $O$ 이상인가?
:::

:::hint
(4)에서는 $V^{-1} - (V + tI_n)^{-1} = tV^{-1}(V + tI_n)^{-1}$을 쓴다.
:::

:::proof
행렬의 부등식을 곱하고 더하는 것은 확률벡터와 전이행렬의 (4)에 의한다. 아래에서 $\mathbf{1}$은 모든 성분이 $1$인 $\mathbb{R}^n$의 벡터이다.

**(1)** **(가)이면 (나)이다.** $0 \le \operatorname{spr}(B) < s$이므로 $s$는 양수이고, 스펙트럼 반지름의 (1)의 (ii)에 의해 $\operatorname{spr}(s^{-1}B) < 1$이다. [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (2)에 의해 $s^{-1}B$의 거듭제곱은 $O$로 수렴하므로, [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 (1), (3)에 의해 $I_n - s^{-1}B$는 가역이고 그 역행렬은 $O$ 이상이다. $V = s(I_n - s^{-1}B)$이므로 $V$는 가역이고 $V^{-1} = s^{-1}(I_n - s^{-1}B)^{-1} \ge O$이다.

**(나)이면 (라)이다.** $x = V^{-1}\mathbf{1}$이라 하자. $V^{-1} \ge O$이고 $V^{-1}$은 가역이므로 어느 행도 모두 $0$은 아니다. 따라서 $x$의 성분은 모두 양수이고 $Vx = \mathbf{1} > 0$이다.

**(라)이면 (가)이다.** $x > 0$, $Vx > 0$이라 하고, $s$를 모든 대각성분 $v_{i,i}$ 이상인 양수라 하자. $B = sI_n - V$라 하면 대각성분 $s - v_{i,i}$와 대각 밖의 성분 $-v_{i,j}$가 모두 $0$ 이상이므로 $B \ge O$이다. $Bx = sx - Vx < sx$이므로 [[comparison-of-perron-roots|페론 근의 비교]]의 (1)의 (ii)에 의해 $\operatorname{spr}(B) < s$이다.

여기까지로 (가), (나), (라)는 서로 같은 말이다.

**(가)이면 (다)이다.** $c$가 $V$의 특성다항식의 복소수 근이라 하자. [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)와 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)에 의해 $0$이 아닌 $z \in \mathbb{C}^n$이 있어 $\iota(V)z = cz$이다. $B = sI_n - V$이므로 $\iota(B)z = (s - c)z$이고, $s - c$는 $\iota(B)$의 고윳값이다. 따라서 $|s - c| \le \operatorname{spr}(B) < s$이고
$$
\begin{aligned}
\operatorname{Re} c &= s - \operatorname{Re}(s - c) \\
&\ge s - |s - c| > 0
\end{aligned}
$$
이다.

**(다)이면 (나)이다.** $0$ 이상인 실수 $t$에 대하여 $V_t = V + tI_n$이라 하자. $V_t$도 대각 밖의 성분이 $0$ 이하이므로 $V_t$에 대한 (나)와 (라)는 같은 말이다. $V_t$가 (라)를 만족하는 $0$ 이상인 실수 $t$ 전체의 집합을 $T$라 하자.

- $t$가 충분히 크면 $V_t\mathbf{1} > 0$이므로 $t \in T$이다. 따라서 $T$는 공집합이 아니다.
- $t \in T$이고 $t < t'$이면, $x > 0$, $V_tx > 0$인 $x$에서 $V_{t'}x = V_tx + (t' - t)x > 0$이므로 $t' \in T$이다.
- $t \in T$이고 $0 < t$이면, 같은 $x$와 작은 양수 $\delta \le t$에서 $V_{t - \delta}x = V_tx - \delta x > 0$이므로 $T$는 $t$보다 작은 원소를 갖는다.

$t_0 = \inf T$라 하자. $0 \le t_0$이다. $V_{t_0}$이 가역이 아니면 $V_{t_0}w = 0$인 $w \ne 0$이 있어 $Vw = -t_0w$이고, [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 (4)에 의해 $-t_0$은 $V$의 특성다항식의 근이 된다. $-t_0 \le 0$이므로 (다)에 모순이다. 따라서 $V_{t_0}$은 가역이다. $X = V_{t_0}^{-1}$이라 하고 최대 행 합 $\lVert X \rVert_{\mathrm{row}}$를 $m$이라 하자. $m$은 양수이다.

$\delta$가 $\delta m < 1$인 양수라 하자. $t_0 < t_0 + \delta$이므로 $T$는 $t_0 + \delta$보다 작은 원소를 갖고, 위의 둘째 사실에 의해 $t_0 + \delta \in T$이다. 따라서 $Y = V_{t_0 + \delta}^{-1}$은 $O$ 이상이다. $V_{t_0 + \delta} = V_{t_0}(I_n + \delta X)$이고, [[induced-matrix-norm|유도 행렬 노름]]의 (3)과 (7)에 의해 $I_n + \delta X$는 가역이며 그 역행렬 $Z$의 최대 행 합은 $1/(1 - \delta m)$ 이하이다. [[inverse-matrix-properties|역행렬의 성질]]의 (3)에 의해 $Y = ZX$이고
$$
\begin{aligned}
X - Y &= Z(I_n + \delta X)X - ZX \\
&= \delta ZX^2
\end{aligned}
$$
이다. 유도 행렬 노름의 (1)의 (iv)에 의해 $X - Y$의 최대 행 합은 $\delta m^2/(1 - \delta m)$ 이하이고, $Y$의 성분은 $0$ 이상이므로 $X$의 모든 성분은
$$
-\frac{\delta m^2}{1 - \delta m}
$$
이상이다. $\delta$는 $\delta m < 1$인 어느 양수여도 되므로 $X \ge O$이다. 곧 $V_{t_0}$은 (나)를 만족하고 $t_0 \in T$이다. $t_0$이 양수이면 위의 셋째 사실에 의해 $T$에 $t_0$보다 작은 원소가 있어 $t_0 = \inf T$에 모순이다. 따라서 $t_0 = 0$이고 $V$는 (나)를 만족한다.

**(3)의 (i)의 앞부분과 (2)** (라)의 $x$를 잡으면 $0 < (Vx)_i \le v_{i,i}x_i$이므로 $0 < v_{i,i}$이다. 따라서 모든 $v_{i,i}$ 이상인 실수 $s$는 양수이고, (라)에서 (가)를 얻은 논증을 이 $s$에 그대로 쓰면 (2)가 나온다.

**(3)** (i) $V^T$의 대각 밖 성분도 $0$ 이하이고, 역행렬의 성질의 (4)에 의해 $(V^T)^{-1} = (V^{-1})^T \ge O$이므로 $V^T$는 (나)를 만족한다.

(ii) $x > 0$, $Vx > 0$이라 하자. $W - V \ge O$이므로 ℝⁿ 의 성분별 순서의 (3)에 의해 $(W - V)x \ge 0$이고 $Wx \ge Vx > 0$이다. 곧 $W$는 (라)를 만족한다. 또
$$
\begin{aligned}
V^{-1} - W^{-1} &= V^{-1}(W - V)W^{-1} \\
&\ge O
\end{aligned}
$$
이다. $0 \le t$이면 $W = V + tI_n$이 가정을 만족한다.

**(4)** $V_t = V + tI_n$은 (3)의 (ii)에 의해 정칙 M-행렬이고 $V_t^{-1} \le V^{-1}$이다. 또
$$
\begin{aligned}
V^{-1} - V_t^{-1} &= V^{-1}(V_t - V)V_t^{-1} \\
&= tV^{-1}V_t^{-1}
\end{aligned}
$$
이다. $V_t^{-1} \le V^{-1}$을 오른쪽에 쓰면 $V^{-1} - V_t^{-1} \le t(V^{-1})^2$이고, 이것이 첫째 부등식이다.

$s$가 모든 $i$에서 $v_{i,i} + t$ 이상이면, $V_t$에 (2)를 써서 $B = sI_n - V_t$는 $B \ge O$, $\operatorname{spr}(B) < s$를 만족한다. (1)의 첫 부분에서와 같이 노이만 급수의 (3)에 의해 $(I_n - s^{-1}B)^{-1} \ge I_n$이므로 $V_t^{-1} = s^{-1}(I_n - s^{-1}B)^{-1} \ge s^{-1}I_n$이다. 따라서 $V^{-1} - V_t^{-1} = tV^{-1}V_t^{-1} \ge (t/s)V^{-1}$이고, 이것이 둘째 부등식이다.
:::

## 예시와 반례

:::example[두 칸일 때의 판정]
$b$, $c$가 $0$ 이상이고
$$
V = \begin{pmatrix} a & -b \\ -c & d \end{pmatrix}
$$
라 합시다. $V$가 정칙 M-행렬인 것은 정확히 $a$, $d$가 양수이고 $bc < ad$일 때입니다. 가역이면 역행렬은
$$
V^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & b \\ c & a \end{pmatrix}
$$
입니다. $a$, $d$가 양수이고 $bc < ad$이면 이것은 $O$ 이상입니다. 거꾸로 정칙 M-행렬이면 (3)에 의해 $a$, $d$가 양수이고, $V^{-1}$의 성분 $d/(ad - bc)$가 $0$ 이상이므로 $ad - bc$는 양수입니다.
:::

:::example[행의 합이 모두 양수인 행렬]
대각 밖의 성분이 $0$ 이하이고 각 행의 합이 모두 양수이면, (라)에 $x = \mathbf{1}$을 넣어 정칙 M-행렬임을 압니다. 거꾸로는 아닙니다. $a = d = 1$, $b = 2$, $c = 1/4$인 앞의 꼴의 행렬은 $bc = 1/2 < 1$이므로 정칙 M-행렬이지만 첫 행의 합은 $-1$입니다. 이때는 무게를 $x = (3, 1)$로 주면 $Vx = (1, 1/4)$입니다.
:::

:::counterexample[경계에 있는 행렬]
$a = b = c = d = 1$인 행렬은 $I_2 - B$의 꼴이고 $B$의 스펙트럼 반지름이 $1$입니다. $1 \le 1$이지만 $1 < 1$은 아니므로 (가)를 만족하지 않고, 실제로 $V\mathbf{1} = 0$이어서 역행렬이 없습니다. 책에 따라서는 이런 행렬까지 M-행렬이라 부릅니다. "정칙"은 이 경우를 뺀다는 뜻입니다.
:::

:::counterexample[대각 밖 성분의 부호 조건을 뺀 경우]
성분이 $0$과 $1$인 행렬
$$
P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
$$
은 자기 자신이 역행렬이므로 $P^{-1} \ge O$입니다. 그러나 $P$의 고윳값은 $1$과 $-1$이어서 (다)가 성립하지 않습니다. (나)와 (다)가 같은 말인 것은 대각 밖의 성분이 $0$ 이하라는 가정 덕분입니다.
:::

## 확인 질문

:::check[$n = 1$일 때 정칙 M-행렬은 무엇입니까?]
성분이 양수인 $1 \times 1$ 행렬입니다. 대각 밖의 성분이 없으므로 부호 조건은 저절로 성립하고, (나)는 $v \ne 0$이고 $1/v \ge 0$이라는 것, (다)와 (라)는 $0 < v$라는 것입니다.
:::

:::check[정칙 M-행렬의 성분을 줄이면 여전히 정칙 M-행렬입니까?]
그렇지 않을 수 있습니다. (3)의 (ii)는 성분을 키울 때의 말입니다. $a = d = 1$, $b = c = 1/2$인 행렬은 정칙 M-행렬이지만, $b$와 $c$를 $1$로 바꾸어 대각 밖의 성분을 $-1$로 줄이면 역행렬이 없습니다.
:::

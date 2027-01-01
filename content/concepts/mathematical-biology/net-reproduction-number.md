---
title: 순재생산수와 성장률
title_en: The Net Reproduction Number and the Growth Rate
aliases: [순재생산수, 순재생산율, 순번식률, net reproduction number, net reproductive rate, net reproductive number]
kind: theorem
field: mathematical-biology
msc: ["92D25", "15B48"]
level: undergrad
summary: 한 걸음의 변화를 살아남아 옮겨 가는 몫과 새로 태어나는 몫으로 나눈 행렬 모형에서, 한 세대의 배율인 순재생산수를 정의한다. 순재생산수의 역수는 태어나는 몫에 곱했을 때 성장률을 1 로 만드는 하나뿐인 수이다. 성장률과 순재생산수는 1 의 같은 쪽에 있고, 성장률이 언제나 1 에 더 가깝거나 같다. 레슬리 행렬에서는 순재생산수가 출생 수와 생존율의 곱의 합이 된다.
requires: [matrix, stochastic-matrix, irreducible-nonnegative-matrix, spectral-radius, invertible-matrix, powers-of-a-matrix-and-spectral-radius, leslie-matrix, comparison-of-perron-roots, order-properties-of-reals, componentwise-order-on-rn, standard-inner-product, finite-sum-of-reals, neumann-series-of-a-matrix, continuous-function, matrix-power-as-path-sum, intermediate-value-theorem, perron-frobenius-theorem, standard-basis]
proof: full
sources:
  - ref: li-schneider-perron-frobenius
    loc: "1절의 모형과 Q, R0 의 정의, p.2; 2절의 마지막 문단, p.5; Theorem 3.1 과 그 증명, pp.5–6; Theorem 3.3, p.6; Proposition 4.1, Theorem 4.2, Theorem 4.3, p.7; 5절의 배율을 견준 문단, p.9, 레슬리 모형과 5 × 5 행렬의 예, pp.10–11"
    checked: original
    note: "출처의 Q 가 이 항목의 G 이고, 출처는 그 스펙트럼 반지름을 net reproductive rate 라 부르며 net reproductive number, basic reproduction ratio 라는 이름도 적는다. 출처의 T 에는 열의 합이 1 이하라는 조건이 더 있지만 증명에 쓰지 않는다고 밝힌다. (2)와 (4)는 Theorem 3.1 과 Theorem 4.2 에 해당한다. 출처의 Theorem 3.1 은 R0 > 0 과 T ≠ O 를 가정하고 Q 의 0 이상인 왼쪽 고유벡터에서 출발하며, R0 > 0 은 다른 논문에서 가져온 Proposition 4.1 로 얻는다. 이 항목은 거꾸로 T + cF 의 스펙트럼 반지름이 1 이 되는 c 를 사잇값 정리로 먼저 찾아 R0 > 0 까지 함께 증명한다. 기약이 아닌 P 는 Theorem 3.3 이 다룬다. 반례 '세대의 행렬이 기약이 아닌 예' 는 Q 가 기약인 것이 정확히 F 의 모든 행에 양수가 있을 때라는 Theorem 4.2 의 마지막 문장과 맞고, 5절의 5 × 5 행렬도 그런 예이다. (5)에 대하여 출처(p.10)는 R0 가 Q 의 (1, 1) 성분이라고 하면서 'equals the sum of the elements of the first row of F' 라고도 적는데, 식 (14)에 s = 1 을 넣은 값은 생존율의 곱이 들어간 f_1 + f_2 t_1 + ⋯ 이고 이것이 (5)의 식이다. Theorem 4.3 은 기약이 아닌 P 에서 R0 가 0 일 수 있음을 다루고, 반례 '성장률을 1 로 만드는 배율이 없는 예' 가 그런 경우이다. 둘째 확인 질문은 출처가 T 와 F 를 함께 1/r 배 하는 것(p.5)과 F 만 1/R0 배 하는 것을 견주는 말(p.9)과 같은 발상이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 순재생산수의 등호 조건을 진술에 올리고 원시성 판정을 위수로 증명했다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
행렬 $I_n$, $O$는 [[matrix|행렬]]의 것이고, 행렬의 $A \le B$, $A \ge O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 성분별 순서이다. 기약 비음행렬은 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]], $\operatorname{spr}$은 [[spectral-radius|스펙트럼 반지름]], 역행렬은 [[invertible-matrix|가역행렬]]의 것이다.

$n$이 자연수이고 $T$와 $F$가 $n \times n$ 비음행렬로서 다음을 만족한다고 하자.

- $P = T + F$가 기약 비음행렬이다.
- $\operatorname{spr}(T) < 1$이다.
- $F \ne O$이다.

$r = \operatorname{spr}(P)$라 하고 이것을 **성장률**이라 부른다. [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (5)에 의해 $I_n - T$는 가역이다. 행렬
$$
G = F(I_n - T)^{-1}
$$
의 스펙트럼 반지름 $R_0 = \operatorname{spr}(G)$를 **순재생산수**(net reproduction number)라 한다.

1. ($G$의 부호) $(I_n - T)^{-1} \ge I_n$이고 $G \ge F$이다. 특히 $G$는 비음행렬이다.
2. (성장률을 $1$로 만드는 배율) $R_0 > 0$이다. 양의 실수 $c$가 $\operatorname{spr}(T + cF) = 1$을 만족하는 것은 정확히 $c = 1/R_0$일 때이다.
3. ($1$과의 비교) $r > 1$, $r = 1$, $r < 1$인 것은 각각 정확히 $R_0 > 1$, $R_0 = 1$, $R_0 < 1$일 때이다.
4. (두 수의 크기)
   - (i) $R_0 \ge 1$이면 $1 \le r \le R_0$이다.
   - (ii) $R_0 \le 1$이면 $R_0 \le r \le 1$이다.
   - (iii) $r = R_0$인 것은 정확히 $T = O$이거나 $R_0 = 1$일 때이다.
5. (레슬리 행렬) $L$이 [[leslie-matrix|레슬리 행렬]]이고, $F$가 첫째 행은 $L$과 같고 나머지 성분은 $0$인 행렬, $T = L - F$라 하자. 그러면 $T$와 $F$는 위의 세 조건을 만족하고
   $$
   R_0 = \sum_{k=1}^{n} b_k\,l_k
   $$
   이다. 곧 레슬리 행렬과 오일러–로트카 방정식의 (4)의 $R_0$와 같다.
:::

:::english
The matrices $I_n$ and $O$, the entrywise order $A \le B$ and $A \ge O$ of matrices, irreducible nonnegative matrices, the spectral radius $\operatorname{spr}$ and inverse matrices are as in the corresponding items.

Let $n$ be a natural number, and let $T$ and $F$ be nonnegative $n \times n$ matrices such that

- $P = T + F$ is an irreducible nonnegative matrix,
- $\operatorname{spr}(T) < 1$,
- $F \ne O$.

Put $r = \operatorname{spr}(P)$ and call it the **growth rate**. By part (5) of the item on the spectral radius and powers of a matrix, $I_n - T$ is invertible. The spectral radius $R_0 = \operatorname{spr}(G)$ of the matrix
$$
G = F(I_n - T)^{-1}
$$
is called the **net reproduction number**.

1. (Sign of $G$) We have $(I_n - T)^{-1} \ge I_n$ and $G \ge F$. In particular, $G$ is a nonnegative matrix.
2. (The factor that makes the growth rate $1$) We have $R_0 > 0$. A positive real number $c$ satisfies $\operatorname{spr}(T + cF) = 1$ if and only if $c = 1/R_0$.
3. (Comparison with $1$) We have $r > 1$, $r = 1$, $r < 1$ if and only if $R_0 > 1$, $R_0 = 1$, $R_0 < 1$, respectively.
4. (Size of the two numbers)
   - (i) If $R_0 \ge 1$, then $1 \le r \le R_0$.
   - (ii) If $R_0 \le 1$, then $R_0 \le r \le 1$.
   - (iii) We have $r = R_0$ if and only if $T = O$ or $R_0 = 1$.
5. (Leslie matrices) Let $L$ be a Leslie matrix, let $F$ be the matrix whose first row is that of $L$ and whose other entries are $0$, and let $T = L - F$. Then $T$ and $F$ satisfy the three conditions above, and
   $$
   R_0 = \sum_{k=1}^{n} b_k\,l_k.
   $$
   Thus $R_0$ is the number $R_0$ of part (4) of the item on Leslie matrices and the Euler–Lotka equation.
:::

## 직관

개체를 나이 대신 아무 단계로나 나누었다고 합시다. $T$의 $(i, j)$ 성분은 단계 $j$의 한 단위 가운데 한 걸음 뒤 살아서 단계 $i$에 있는 몫이고, $F$의 $(i, j)$ 성분은 단계 $j$의 한 단위가 한 걸음 동안 내놓는 단계 $i$의 새 단위입니다. 늘어나는 빠르기를 재는 방법이 둘 있습니다. 하나는 시계로 재는 것으로, 한 걸음의 배율이 성장률 $r$입니다. 곱하는 수이므로 $1$이 늘지도 줄지도 않는 값입니다. [[logistic-growth-equation|로지스틱 방정식과 그 해]]의 성장률은 변화율에 나오는 수여서 $0$이 그런 값이고, 여기의 것과 다릅니다. 다른 하나는 세대로 재는 것입니다. 처음의 무리 $y$는 $k$걸음 뒤에 $T^ky$만큼 남아 있고 그때 $FT^ky$를 낳습니다. 평생 낳는 것을 모두 더하면 $Fy + FTy + FT^2y + \cdots = Gy$이고, 그래서 $G$의 스펙트럼 반지름 $R_0$가 한 세대의 배율입니다.

이자에 견주면, 빌려준 돈이 만기에 몇 배가 되는지와 한 해에 몇 배가 되는지의 차이입니다. 만기에 원금보다 많이 돌아오는 것과 해마다 불어나는 것은 같은 일이므로 (3)은 자연스럽습니다. 만기가 여러 해이면 만기의 배율이 한 해의 배율보다 $1$에서 더 멀리 떨어집니다. 이것이 (4)입니다.

태어난 단위가 다음 걸음으로 하나도 넘어가지 않으면($T = O$) 한 세대가 꼭 한 걸음이므로 두 배율이 같습니다. 이 경우와 둘 다 $1$인 경우 말고는 $r$과 $R_0$가 늘 다릅니다.

(2)는 재는 방법도 알려 줍니다. 태어나는 몫만 $c$배로 바꾸어 전체가 늘지도 줄지도 않게 만드는 $c$를 찾으면 그 역수가 $R_0$입니다. $T$와 $F$를 함께 $c$배 하는 것과는 다릅니다. 그때 전체를 $1$로 맞추는 배율은 $1/r$입니다.

## 증명

:::idea
$g(c) = \operatorname{spr}(T + cF)$가 $c$의 연속인 순증가함수이고, 작은 $c$에서 $1$보다 작고 큰 $c$에서 $1$보다 큰 것을 보인다. 그래서 $g(c_*) = 1$인 $c_*$가 하나 있다. $T + c_*F$의 왼쪽 페론 벡터는 $G$의 전치행렬의 양수인 고유벡터이기도 해서 $R_0 = 1/c_*$이 나온다. 나머지는 $g$의 값을 $c = 1$과 $c = c_*$에서 견준 것이다.
:::

:::hint
$c < c'$이면 $T + c'F \le \frac{c'}{c}(T + cF)$입니다. 여기서 $g$의 연속성을 끌어내 보세요.
:::

:::hint
모든 성분이 $1$인 벡터를 $\mathbf{1}$이라 하고 $x = (I_n - T)^{-1}\mathbf{1}$로 두면 $Tx = x - \mathbf{1}$입니다. $c$가 작을 때 $(T + cF)x$와 $x$를 견주어 보세요.
:::

:::hint
$u$가 $T + c_*F$의 왼쪽 페론 벡터이면 모든 $x$에서 $\langle u, Tx \rangle + c_*\langle u, Fx \rangle = \langle u, x \rangle$입니다. $x = (I_n - T)^{-1}y$를 넣어 보세요.
:::

:::proof
"기약 (k)"는 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]], "비교 (k)"는 [[comparison-of-perron-roots|페론 근의 비교]]의 번호이다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 계산하고, $\mathbb{R}^n$의 $x \le y$, $x < y$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. $\mathbf{1}$은 모든 성분이 $1$인 $\mathbb{R}^n$의 원소이고, $K = (I_n - T)^{-1}$로 쓴다. $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]이다.

**(1)의 증명.** $\operatorname{spr}(T) < 1$이므로 [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (2)에 의해 $(T^k)_{k \ge 0}$은 $O$로 수렴한다. $T \ge O$이므로 [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 (3)에 의해 $K \ge I_n$이다. $F \ge O$와 $K - I_n \ge O$의 곱은 성분이 모두 $0$ 이상이므로 $G - F = F(K - I_n) \ge O$이다.

**함수 $g$.** 양의 실수 $c$에 대하여 $A_c = T + cF$, $g(c) = \operatorname{spr}(A_c)$라 하자. $A_1 = P$이고 $g(1) = r$이다. $P$의 성분이 양수인 자리에서는 $T$나 $F$의 성분이 양수이므로 $A_c$의 성분도 양수이다. 기약 (4)의 (iii)에 의해 모든 $A_c$는 기약 비음행렬이다.

$0 < c < c'$이라 하자. $A_c \le A_{c'}$이고 $F \ne O$이므로 $A_c \ne A_{c'}$이다. 비교 (2)의 (iii)에 의해 $g(c) < g(c')$이다. 또 $c'/c > 1$이고 $T \ge O$이므로
$$
\begin{aligned}
A_{c'} &= T + c'F \\
&\le \frac{c'}{c}\,T + c'F = \frac{c'}{c}\,A_c
\end{aligned}
$$
이다. 비교 (1)의 (iii)과 [[spectral-radius|스펙트럼 반지름]]의 (1)의 (ii)에 의해 $g(c') \le \frac{c'}{c}\,g(c)$이다. 정리하면 $0 < c < c'$일 때
$$
g(c) < g(c') \le \frac{c'}{c}\,g(c)
$$
이다. 이 식을 두 쪽 부등식이라 부른다.

**$g$는 연속이다.** $a > 0$이라 하자. $c \ge a/2$인 모든 $c$에서
$$
|g(c) - g(a)| \le \frac{2g(a)}{a}\,|c - a|
$$
임을 보인다. $c = a$이면 양변이 $0$이다. $c > a$이면 두 쪽 부등식에 의해 $0 < g(c) - g(a) \le \frac{c - a}{a}\,g(a)$이다. $a/2 \le c < a$이면 $0 < g(a) - g(c) \le \frac{a - c}{c}\,g(c) \le \frac{2(a - c)}{a}\,g(a)$이다. 이제 $\varepsilon > 0$에 대하여 $\delta$를 $a/2$와 $\frac{a\varepsilon}{2(g(a) + 1)}$ 가운데 작은 쪽으로 잡으면, $|c - a| < \delta$일 때 $c > a/2$이고 $|g(c) - g(a)| < \varepsilon$이다. 그러므로 $g$는 $a$에서 [[continuous-function|연속]]이다.

**작은 $c$에서 $g(c) < 1$이다.** $x = K\mathbf{1}$이라 하자. $K \ge I_n$이므로 $x \ge \mathbf{1} > 0$이고, $(I_n - T)x = \mathbf{1}$에서 $Tx = x - \mathbf{1}$이다. $F \ge O$이므로 $Fx \ge 0$이다. $Fx$의 성분 가운데 가장 큰 것을 $m$이라 하고 $c_0 = \frac{1}{m + 1}$로 두면 $c_0Fx$의 모든 성분이 $1$보다 작다. 따라서
$$
A_{c_0}x = x - \mathbf{1} + c_0Fx < x
$$
이고, 비교 (1)의 (ii)에 의해 $g(c_0) < 1$이다.

**큰 $c$에서 $g(c) > 1$이다.** $F \ne O$이므로 $F$의 $(i, j)$ 성분 $f$가 양수인 $i$, $j$가 있다. $P$가 기약이므로 $(P^m)_{j,i} > 0$인 정수 $m \ge 1$이 있다. $\eta = f \cdot (P^m)_{j,i} > 0$으로 둔다. $c \ge 1$이면 $A_c \ge P$이므로 기약 (2)의 (i)에 의해 $(A_c)^m \ge P^m$이다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (iii)에 의해
$$
\begin{aligned}
\bigl((A_c)^{m+1}\bigr)_{i,i} &\ge (A_c)_{i,j}\,\bigl((A_c)^m\bigr)_{j,i} \\
&\ge cf \cdot (P^m)_{j,i} = c\eta
\end{aligned}
$$
이고, 비교 (4)에 의해 $g(c)^{m+1} \ge c\eta$이다. $c_1 = 1 + 1/\eta$로 두면 $g(c_1)^{m+1} \ge \eta + 1 > 1$이다. $0 \le g(c_1) \le 1$이라면 $g(c_1)^{m+1} \le 1$이므로 $g(c_1) > 1$이다.

**$g(c_*) = 1$인 $c_*$.** $g(c_0) < 1 < g(c_1)$이고 $g$가 순증가하므로 $c_0 < c_1$이다. [[intermediate-value-theorem|사잇값 정리]]의 (3)에 의해 $g(c_*) = 1$인 $c_* \in (c_0, c_1)$가 있고, $g$가 순증가하므로 $g(c) = 1$인 양의 실수 $c$는 $c_*$뿐이다.

**(2)의 증명.** $R_0 = 1/c_*$임을 보이면 된다. $u$를 기약 비음행렬 $A_{c_*}$의 왼쪽 페론 벡터라 하자. $u > 0$이고 $A_{c_*}$의 페론 근이 $1$이므로, [[perron-frobenius-theorem|페론–프로베니우스 정리]]의 (1)에 의해 모든 $x \in \mathbb{R}^n$에서 $\langle u, Tx + c_*Fx \rangle = \langle u, x \rangle$, 곧
$$
c_*\langle u, Fx \rangle = \langle u, (I_n - T)x \rangle
$$
이다. $y \in \mathbb{R}^n$을 잡고 $x = Ky$를 넣으면 $Fx = Gy$, $(I_n - T)x = y$이므로 $\langle u, Gy \rangle = \frac{1}{c_*}\langle u, y \rangle$이다. 표준내적의 (4)에 의해 왼쪽은 $\langle G^Tu, y \rangle$이고, $y$에 표준기저의 원소를 차례로 넣으면
$$
G^Tu = \frac{1}{c_*}\,u
$$
이다. $G^T \ge O$이고 $u > 0$이므로, 비교 (1)의 (i)에 의해 $\operatorname{spr}(G^T) \ge 1/c_*$이고 (ii)에 의해 $\operatorname{spr}(G^T) \le 1/c_*$이다. 스펙트럼 반지름의 (1)의 (i)에 의해 $R_0 = \operatorname{spr}(G) = \operatorname{spr}(G^T) = 1/c_* > 0$이다.

**(3)의 증명.** $g$가 순증가하고 $g(c_*) = 1$, $g(1) = r$이므로, $r > 1$, $r = 1$, $r < 1$인 것은 각각 정확히 $1 > c_*$, $1 = c_*$, $1 < c_*$일 때이다. $c_* = 1/R_0$이므로 이것은 각각 $R_0 > 1$, $R_0 = 1$, $R_0 < 1$과 같다.

**(4)의 증명.** $R_0 = 1$이면 (3)에 의해 $r = 1 = R_0$이다.

$R_0 > 1$이라 하자. $c_* < 1$이고, (3)에 의해 $r > 1$이며, 두 쪽 부등식에서 $c = c_*$, $c' = 1$로 두면 $r \le R_0$이다. $T \ne O$이면 $R_0T \ne T$이므로
$$
P = T + F \le R_0T + F = R_0\,A_{c_*}
$$
에서 양쪽은 같지 않다. $R_0A_{c_*}$은 기약 비음행렬이고(기약 (4)의 (iii)) 그 스펙트럼 반지름은 $R_0$이므로 비교 (2)의 (iii)에 의해 $r < R_0$이다.

$R_0 < 1$이라 하자. $c_* > 1$이고, (3)에 의해 $r < 1$이며, 두 쪽 부등식에서 $c = 1$, $c' = c_*$로 두면 $1 \le c_*r$, 곧 $R_0 \le r$이다. $T \ne O$이면 $c_*T \ne T$이므로
$$
A_{c_*} = T + c_*F \le c_*T + c_*F = c_*P
$$
에서 양쪽은 같지 않다. $c_*P$는 기약 비음행렬이고 그 스펙트럼 반지름은 $c_*r$이므로 비교 (2)의 (iii)에 의해 $1 < c_*r$, 곧 $R_0 < r$이다.

세 경우를 모으면 (i)과 (ii)가 나온다. 또 $T \ne O$이고 $R_0 \ne 1$이면 $r \ne R_0$이다. $T = O$이면 $K = I_n$이고 $G = F = P$이므로 $r = R_0$이다. 이것으로 (iii)이 증명되었다.

**(5)의 증명.** $F \ge O$이고 $T \ge O$이며 $F$의 $(1, n)$ 성분이 $b_n > 0$이므로 $F \ne O$이다. $T + F = L$은 [[leslie-matrix|레슬리 행렬과 오일러–로트카 방정식]]의 (1)에 의해 기약이다. $T$는 대각성분이 모두 $0$인 아래삼각행렬이므로 스펙트럼 반지름의 (3)에 의해 $\operatorname{spr}(T) = 0$이다. 세 조건이 모두 성립한다.

$k$번째 성분이 $l_k$인 벡터를 $l$이라 하자. $Tl$의 첫째 성분은 $0$이고 $k + 1$번째 성분은 $s_kl_k = l_{k+1}$이므로($1 \le k \le n - 1$) $(I_n - T)l = l - Tl$은 첫째 성분이 $l_1 = 1$이고 나머지가 $0$인 벡터, 곧 $e_1$이다([[standard-basis|표준기저]]). 그러므로 $l = Ke_1$이고, 이것은 $K$의 첫째 열이다. $G = FK$의 첫째 열은 $Fl$이고 그 첫째 성분은 $\sum_{k=1}^{n} b_kl_k$이다. $F$의 둘째 행부터는 모두 $0$이므로 $G$의 둘째 행부터도 모두 $0$이다. 따라서 $G$는 위삼각행렬이고 대각성분은 $\sum_{k=1}^{n} b_kl_k \ge 0$과 $0$들이다($n = 1$이면 앞의 것 하나이다). 스펙트럼 반지름의 (3)에 의해 $R_0 = \sum_{k=1}^{n} b_kl_k$이다.
:::

## 예시와 반례

:::example[단계가 하나인 경우]
$n = 1$이고 $T = \begin{pmatrix} \tau \end{pmatrix}$, $F = \begin{pmatrix} f \end{pmatrix}$라 합시다. 조건은 $0 \le \tau < 1$과 $f > 0$입니다. 성장률은 $r = \tau + f$이고 순재생산수는 $R_0 = f/(1 - \tau)$입니다. $R_0 > 1$은 $f > 1 - \tau$, 곧 $r > 1$과 같은 말입니다. $\tau = 1/2$, $f = 1$이면 $r = 3/2$, $R_0 = 2$입니다.
:::

:::example[어린 단계와 다 자란 단계]
어린 단위는 한 걸음 뒤 절반이 다 자란 단계로 넘어가고, 다 자란 단위는 한 걸음마다 절반이 남으며 어린 단위를 $3$씩 내놓는다고 합시다(계산을 보이려고 만든 수입니다).
$$
\begin{aligned}
T &= \begin{pmatrix} 0 & 0 \\ 1/2 & 1/2 \end{pmatrix}, \\
F &= \begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
이면
$$
\begin{aligned}
(I_2 - T)^{-1} &= \begin{pmatrix} 1 & 0 \\ 1 & 2 \end{pmatrix}, \\
G &= \begin{pmatrix} 3 & 6 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
이고 $R_0 = 3$입니다. $P = T + F$의 고윳값은 $\lambda^2 = \tfrac{1}{2}\lambda + \tfrac{3}{2}$의 근 $3/2$과 $-1$이므로 $r = 3/2$이고, $1 < r < R_0$입니다. $F$를 $1/3$배 하면 $T + \tfrac{1}{3}F$의 고윳값은 $1$과 $-1/2$이 되어 (2)와 맞습니다.
:::

:::counterexample[세대의 행렬이 기약이 아닌 예]
$P$가 기약이어도 $G$는 기약이 아닐 수 있습니다. 바로 앞의 예에서 $G$의 둘째 행은 영벡터이므로 $G$의 거듭제곱의 둘째 행도 모두 영벡터입니다. $n \ge 2$인 레슬리 행렬에서도 (5)의 증명에서 보았듯 $G$의 둘째 행부터 모두 $0$이어서 $G$는 기약이 아닙니다. 그래서 $G$에 페론–프로베니우스 정리를 바로 쓰지 않고 $T + c_*F$를 거쳐 $R_0$를 구했습니다.
:::

:::counterexample[성장률을 1 로 만드는 배율이 없는 예]
$T = O$, $F = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 $P = F$는 기약이 아닙니다. $G = F$이고 $F^2 = O$이므로 $R_0 = 0$입니다. 모든 $c > 0$에서 $\operatorname{spr}(T + cF) = 0$이어서, $F$를 아무리 크게 해도 성장률이 $1$이 되지 않습니다. (2)에서 기약이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[어린 단계와 다 자란 단계의 예에서 $3$을 $1/2$로 바꾸면 $r$과 $R_0$는 어떻게 놓이는가?]
$G$는 $F$의 배수만큼 바뀌므로 $R_0 = 3 \cdot \tfrac{1}{6} = \tfrac{1}{2}$입니다. $P$의 고윳값은 $\lambda^2 = \tfrac{1}{2}\lambda + \tfrac{1}{4}$의 근이므로 $r = \tfrac{1 + \sqrt{5}}{4} \approx 0.809$입니다. $R_0 < r < 1$이어서 (4)의 (ii)와 맞습니다.
:::

:::check[$T$와 $F$를 함께 $1/r$배 하면 성장률이 $1$이 된다. 그런데도 $1/R_0$를 따로 생각하는 까닭은 무엇인가?]
$T$와 $F$를 함께 줄이는 것과 $F$만 줄이는 것은 다른 바꿈이기 때문입니다. $T$를 그대로 두고 $F$만 바꿀 때 성장률을 $1$로 만드는 배율은 $1/r$이 아니라 $1/R_0$입니다. (4)에 의해 $T \ne O$이고 $r > 1$이면 $1/R_0 < 1/r$입니다. $F$ 하나만 바꾸어 같은 결과를 내려면 더 많이 줄여야 한다는 뜻입니다.
:::

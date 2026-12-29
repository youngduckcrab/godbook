---
title: 마방진 세기
title_en: Counting Magic Squares
aliases: [행과 열의 합이 같은 정수 행렬의 개수, 반마방진, 버코프 다포체의 에르하르트 다항식, magic squares, semi-magic squares, Ehrhart polynomial of the Birkhoff polytope]
kind: theorem
field: combinatorics
msc: ["05A15", "52B20", "15B51"]
level: undergrad
summary: "성분이 0 이상인 정수이고 모든 행과 모든 열의 합이 n 인 정사각행렬의 개수는 n 의 다항식이다. 이중확률행렬의 다포체를 한 행과 한 열을 지운 블록으로 옮겨 격자점을 세는 문제로 바꾸고, 상호 법칙으로 이 다항식의 음의 정수에서의 근과 대칭을 얻는다. 그것으로 크기가 3 이하인 경우의 식을 구한다."
requires: [matrix, linear-map, convex-hull-of-a-set, birkhoff-von-neumann-theorem, order-of-symmetric-group, polytope, faces-by-active-inequalities, relative-interior-of-a-polytope, binomial-coefficient, factorial, polynomial-function, coefficients-of-polynomial-function, lattice-polytope-and-counting-function, ehrhart-theorem, h-star-vector, counting-and-volume, ehrhart-macdonald-reciprocity]
proof: full
sources:
  - ref: beck-pixton-birkhoff-polytope
    loc: "1 절, B_n 의 정의, p.1; 식 (2)–(4)와 그 앞뒤, p.2"
    checked: original
    note: "출처는 이런 행렬을 semi-magic square 라 하고, 그 개수가 이중확률행렬의 다포체의 에르하르트 다항식이며 차수가 (n − 1)² 이라는 것, 크기 1, 2, 3 의 식, 음의 정수에서의 근과 대칭을 적는다. 크기 3 의 식은 MacMahon 의 것이라 하고, 근과 대칭은 식 (2)의 상호 법칙에서 끌어내는 연습문제로 남긴다. 출처의 n 과 t 가 여기의 r 과 n 이다. 출처는 다포체를 모든 성분의 공간에서 보고, 이 항목은 왼쪽 위 블록으로 옮겨 차원이 공간의 차원과 같게 한다. 확인 질문 '크기가 4 인 경우에 필요한 값' 은 p.2 에 적힌, 처음 몇 개의 값에 대칭과 근을 더해 보간하는 방법에서 n = 4 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$r$은 자연수이고 $n$은 $0$ 이상인 정수이다. 성분이 모두 $0$ 이상인 정수이고 모든 행의 합과 모든 열의 합이 $n$인 $r \times r$ [[matrix|행렬]]의 개수를 $H_r(n)$으로 쓴다. 이 항목의 **마방진**은 이런 행렬이다. 대각선의 합이 $n$일 것과 성분이 서로 다를 것은 묻지 않는다. $H_r(0) = 1$이다.

$L_P$, $L_{P^\circ}$와 격자 다포체는 [[lattice-polytope-and-counting-function|격자 다포체와 세는 함수]], $h^*_i(P)$는 [[h-star-vector|h*-벡터]], $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다.

**블록 다포체.** $r \ge 2$이고 $N = (r - 1)^2$이라 하자. $\mathbb{R}^N$의 좌표를 $1 \le j, k \le r - 1$인 순서쌍 $(j, k)$로 번호 붙여 $x_{j,k}$로 쓴다. 다음 네 조건을 만족하는 $x \in \mathbb{R}^N$ 전체의 집합을 $D_r$로 쓴다. 아래에서 $j$와 $k$는 $1$부터 $r - 1$까지 움직인다.

- 모든 $j$, $k$에서 $x_{j,k} \ge 0$이다.
- 모든 $j$에서 $\sum_{k} x_{j,k} \le 1$이다.
- 모든 $k$에서 $\sum_{j} x_{j,k} \le 1$이다.
- $\sum_{j} \sum_{k} x_{j,k} \ge r - 2$이다.

다음이 성립한다.

1. (다포체로 읽기) $r \ge 2$이면 $D_r$은 차원이 $N = (r - 1)^2$인 격자 다포체이다. $0$ 이상인 모든 정수 $n$에서 $L_{D_r}(n) = H_r(n)$이다. 모든 자연수 $n$에서 $L_{D_r^\circ}(n)$은 성분이 모두 자연수이고 모든 행의 합과 모든 열의 합이 $n$인 $r \times r$ 행렬의 개수이다.
2. (다항식) $0$ 이상인 모든 정수 $n$에서 값이 $H_r(n)$인 [[polynomial-function|다항함수]] $\mathbb{R} \to \mathbb{R}$가 정확히 하나 있고, 그 차수는 $(r - 1)^2$이다. 이 다항함수도 $H_r$로 쓴다. $r \ge 2$이면 최고차계수는 $\operatorname{vol}(D_r)$이다.
3. (음의 정수에서의 값)
   - (i) 자연수 $n$에서 $(-1)^{r-1} H_r(-n)$은 성분이 모두 자연수이고 모든 행의 합과 모든 열의 합이 $n$인 $r \times r$ 행렬의 개수이다. 특히 $1 \le n \le r - 1$이면 $H_r(-n) = 0$이다.
   - (ii) 모든 실수 $x$에서 $H_r(-r - x) = (-1)^{r-1} H_r(x)$이다.
4. (h\*-벡터) $r \ge 2$이고 $s = (r - 1)(r - 2)$라 하자. $s < i \le N$이면 $h^*_i(D_r) = 0$이고, $0 \le i \le s$이면 $h^*_i(D_r) = h^*_{s-i}(D_r)$이다. 특히 $h^*_s(D_r) = 1$이다.
5. (작은 크기) $0$ 이상인 모든 정수 $n$에서 $H_1(n) = 1$, $H_2(n) = n + 1$이고
   $$
   \begin{aligned}
   &H_3(n) \\
   &\quad = \frac{(n + 1)(n + 2)(n^2 + 3n + 4)}{8} \\
   &\quad = 3\,C(n + 3, 4) + C(n + 2, 2)
   \end{aligned}
   $$
   이다.
:::

:::english
$r$ is a natural number and $n$ is an integer at least $0$. We write $H_r(n)$ for the number of $r \times r$ matrices whose entries are all integers at least $0$ and whose row sums and column sums are all $n$. A **magic square** in this entry is such a matrix. We do not require the diagonal sums to be $n$, nor the entries to be distinct. $H_r(0) = 1$.

$L_P$, $L_{P^\circ}$ and lattice polytopes are those of the entry on lattice polytopes and counting functions, $h^*_i(P)$ is that of the $h^*$-vector, and $C(n, k)$ is the binomial coefficient.

**The block polytope.** Let $r \ge 2$ and $N = (r - 1)^2$. We index the coordinates of $\mathbb{R}^N$ by ordered pairs $(j, k)$ with $1 \le j, k \le r - 1$ and write $x_{j,k}$. We write $D_r$ for the set of all $x \in \mathbb{R}^N$ satisfying the following four conditions. Below $j$ and $k$ run from $1$ to $r - 1$.

- $x_{j,k} \ge 0$ for all $j$, $k$.
- $\sum_{k} x_{j,k} \le 1$ for all $j$.
- $\sum_{j} x_{j,k} \le 1$ for all $k$.
- $\sum_{j} \sum_{k} x_{j,k} \ge r - 2$.

The following hold.

1. (Reading as a polytope) If $r \ge 2$, then $D_r$ is a lattice polytope of dimension $N = (r - 1)^2$. $L_{D_r}(n) = H_r(n)$ for all integers $n$ at least $0$. For all natural numbers $n$, $L_{D_r^\circ}(n)$ is the number of $r \times r$ matrices whose entries are all natural numbers and whose row sums and column sums are all $n$.
2. (Polynomial) There is exactly one polynomial function $\mathbb{R} \to \mathbb{R}$ whose value is $H_r(n)$ at every integer $n$ at least $0$, and its degree is $(r - 1)^2$. We write $H_r$ also for this polynomial function. If $r \ge 2$, its leading coefficient is $\operatorname{vol}(D_r)$.
3. (Values at negative integers)
   - (i) For a natural number $n$, $(-1)^{r-1} H_r(-n)$ is the number of $r \times r$ matrices whose entries are all natural numbers and whose row sums and column sums are all $n$. In particular $H_r(-n) = 0$ if $1 \le n \le r - 1$.
   - (ii) $H_r(-r - x) = (-1)^{r-1} H_r(x)$ for all real numbers $x$.
4. (The $h^*$-vector) Let $r \ge 2$ and $s = (r - 1)(r - 2)$. If $s < i \le N$, then $h^*_i(D_r) = 0$, and if $0 \le i \le s$, then $h^*_i(D_r) = h^*_{s-i}(D_r)$. In particular $h^*_s(D_r) = 1$.
5. (Small sizes) For all integers $n$ at least $0$ we have $H_1(n) = 1$, $H_2(n) = n + 1$ and
   $$
   \begin{aligned}
   &H_3(n) \\
   &\quad = \frac{(n + 1)(n + 2)(n^2 + 3n + 4)}{8} \\
   &\quad = 3\,C(n + 3, 4) + C(n + 2, 2).
   \end{aligned}
   $$
:::

## 직관

행과 열의 합이 $n$인 행렬을 $n$으로 나누면 이중확률행렬입니다. 그래서 마방진은 이중확률행렬 전체의 집합을 $n$배로 늘린 것의 격자점입니다. 버코프–폰 노이만 정리는 이 집합의 극점이 치환행렬이라고 말하고, 치환행렬의 성분은 정수입니다. 에르하르트의 정리를 쓸 준비가 된 셈입니다.

한 가지 걸리는 것은 성분이 $r^2$개인데 행과 열의 합이 정해져 있어 자유롭지 않다는 점입니다. 마지막 행과 마지막 열을 가리고 왼쪽 위의 $(r - 1) \times (r - 1)$ 블록만 보면 가린 성분은 뺄셈으로 되찾을 수 있습니다. 뺄셈만 쓰므로 블록이 정수이면 전체가 정수입니다. 블록의 조건은 되찾은 성분이 $0$ 이상이라는 것이고, 넷째 조건은 오른쪽 아래 구석의 성분에서 나옵니다.

근과 대칭은 모든 성분이 양수인 마방진에서 나옵니다. 성분마다 $1$을 빼면 행과 열의 합이 $r$만큼 줄어든 마방진이 됩니다. 그래서 안쪽의 격자점을 세는 수는 원래의 수를 $r$만큼 민 것입니다. 상호 법칙이 이 사실을 다항식의 등식으로 바꿉니다. 차수가 $(r - 1)^2$인 다항식의 값을 몇 개만 알아도 되는 것은 이 덕분입니다.

## 증명

:::idea
$t \ge 0$일 때 성분이 $0$ 이상이고 행과 열의 합이 모두 $t$인 행렬과 $D_r$의 네 조건을 $t$배로 늘린 것을 만족하는 블록이 하나씩 짝지어진다. $t = 1$에서 버코프–폰 노이만 정리를 쓰면 $D_r$이 격자 다포체이고, $t = n$에서 격자점을 센다. 나머지는 에르하르트의 정리와 상호 법칙이다.
:::

:::hint
블록 $x$에서 오른쪽 아래 구석의 성분은 $\sum_j \sum_k x_{j,k} - (r - 2)t$입니다.
:::

:::hint
성분이 모두 자연수이고 합이 $n$인 행렬에서 성분마다 $1$을 빼면 합이 $n - r$인 행렬입니다.
:::

:::hint
$H_3$은 4차 다항함수이므로 서로 다른 다섯 점에서의 값으로 정해집니다. $1, 0, -1, -2, -3$을 써 보세요.
:::

:::proof
**(1)의 증명.** $r \ge 2$이고 합의 $j$, $k$는 $1$부터 $r - 1$까지 움직인다. $r \times r$ 행렬 $M = (m_{j,k})$를 $x_{j,k} = m_{j,k}$($1 \le j, k \le r - 1$)인 $x \in \mathbb{R}^N$으로 보내는 함수를 $\beta$라 하자. $\beta$는 [[linear-map|선형사상]]이다.

(가) $t \ge 0$이 실수라 하자. 모든 행의 합과 모든 열의 합이 $t$인 행렬 $M$은 $x = \beta(M)$으로 정해진다. 실제로 처음 $r - 1$개의 행의 합과 처음 $r - 1$개의 열의 합에서
$$
\begin{aligned}
m_{j,r} &= t - \sum_{k} x_{j,k}, \\
m_{r,k} &= t - \sum_{j} x_{j,k}
\end{aligned}
$$
이고, 마지막 행의 합에서
$$
\begin{aligned}
m_{r,r} &= t - \sum_{k} m_{r,k} \\
&= \sum_{j} \sum_{k} x_{j,k} - (r - 2)t
\end{aligned}
$$
이다. 거꾸로 $x \in \mathbb{R}^N$이 무엇이든 이 식들로 $M$을 정하면 모든 행과 모든 열의 합이 $t$이다. 마지막 열의 합은 $\sum_{j} m_{j,r} + m_{r,r} = (r - 1)t - \sum_j \sum_k x_{j,k} + m_{r,r} = t$이고 나머지는 정한 방법에서 나온다. 따라서 $\beta$는 모든 행과 열의 합이 $t$인 행렬 전체에서 $\mathbb{R}^N$으로의 전단사이다. 이 대응에서 $M$의 성분이 모두 $0$ 이상인 것은 정확히 $x$가 $D_r$의 네 조건에서 $1$을 $t$로, $r - 2$를 $(r - 2)t$로 바꾼 것을 만족할 때이다. $t$가 정수이면, $M$의 성분이 모두 정수인 것은 정확히 $x \in \mathbb{Z}^N$일 때이다.

$t = 1$이면 (가)에 의해 $D_r$은 이중확률행렬 전체의 집합 $K$의 상 $\beta(K)$이다. [[birkhoff-von-neumann-theorem|버코프–폰 노이만 정리]]의 (2)에 의해 $K$는 치환행렬 $P_\sigma$들의 볼록 껍질이므로, [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (4)에 의해 $D_r$은 $\beta(P_\sigma)$들의 볼록 껍질이다. $\beta(P_\sigma)$는 유한 개이고 좌표가 $0$이거나 $1$이므로, $D_r$은 [[polytope|다포체]]이고 격자 다포체와 세는 함수의 (1)의 (i)에 의해 격자 다포체이다.

모든 성분이 $\frac{1}{r}$인 행렬은 $K$에 들고 성분이 모두 양수이므로, 그 상에서는 $D_r$을 정하는 부등식이 모두 엄격하다. 따라서 $D_r$ 전체에서 등호인 부등식은 없다. [[faces-by-active-inequalities|등호로 정하는 면]]의 (6)을 면 $D_r$에 쓰면 $\dim D_r = N$이고, [[relative-interior-of-a-polytope|상대 내부]]의 (1)에 의해 $\operatorname{relint} D_r$은 부등식이 모두 엄격한 점 전체의 집합이다.

$n$이 자연수라 하자. $nD_r$은 (가)의 $t = n$인 조건을 만족하는 $x$ 전체의 집합이므로, $nD_r$의 격자점은 성분이 $0$ 이상인 정수이고 행과 열의 합이 $n$인 행렬과 하나씩 짝지어진다. 따라서 $L_{D_r}(n) = H_r(n)$이다. $n = 0$이면 두 수는 모두 $1$이다. $\operatorname{relint}(nD_r) = n \operatorname{relint} D_r$은(격자 다포체와 세는 함수의 (2)) $t = n$인 조건이 모두 엄격한 점 전체의 집합이고, 이 조건들의 양변의 차가 짝지어진 행렬의 성분이다. 따라서 $\operatorname{relint}(nD_r)$의 격자점은 성분이 모두 양의 정수인 행렬과 하나씩 짝지어진다.

**(2)의 증명.** $r = 1$이면 $1 \times 1$ 행렬 $(n)$ 하나뿐이므로 $H_1(n) = 1$이고, 값이 $1$인 상수함수의 차수는 $0 = (1 - 1)^2$이다. $r \ge 2$이면 (1)과 [[ehrhart-theorem|에르하르트의 정리]]의 (4)에 의해 $\operatorname{ehr}_{D_r}$이 그런 다항함수이고 차수는 $N$이다. $\dim D_r = N$이므로 [[counting-and-volume|격자점의 개수와 부피]]의 (3)에 의해 최고차계수는 $\operatorname{vol}(D_r)$이다. 모든 자연수에서 값이 같은 두 다항함수는 같으므로([[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (7)의 (ii)) 하나뿐이다.

**(3)의 증명.** 자연수 $n$에 대하여 성분이 모두 자연수이고 행과 열의 합이 모두 $n$인 $r \times r$ 행렬의 개수를 $H^+_r(n)$이라 하자. $r \ge 2$이면 (1)과 [[ehrhart-macdonald-reciprocity|에르하르트–맥도널드 상호 법칙]]의 (2)에 의해 $H^+_r(n) = L_{D_r^\circ}(n) = (-1)^N H_r(-n)$이다. $(r - 1)^2$과 $r - 1$은 둘 다 짝수이거나 둘 다 홀수이므로 $(-1)^N = (-1)^{r-1}$이다. $r = 1$이면 자연수 $n$에서 $H^+_1(n) = 1$이고 $H_1$은 값이 $1$인 상수함수이므로 같은 식이 성립한다. 성분이 $r$개의 자연수인 행의 합은 $r$ 이상이므로 $n \le r - 1$이면 $H^+_r(n) = 0$이다. 이것이 (i)이다.

$n \ge 0$이 정수라 하자. 성분마다 $1$을 빼는 것은 성분이 모두 자연수이고 행과 열의 합이 $r + n$인 행렬 전체에서, 성분이 $0$ 이상인 정수이고 행과 열의 합이 $n$인 행렬 전체로의 전단사이다. 따라서 $H^+_r(r + n) = H_r(n)$이고, (i)에 의해 $H_r(-r - n) = (-1)^{r-1} H_r(n)$이다. (ii)의 양변은 $x$의 다항함수이고 $0$ 이상인 모든 정수에서 값이 같으므로 모든 실수에서 같다.

**(4)의 증명.** (3)의 증명에서 $L_{D_r^\circ}(n) = H^+_r(n)$은 $n < r$이면 $0$이고 $L_{D_r^\circ}(r) = H_r(0) = 1$이다. 따라서 상호 법칙의 (4)의 $m$은 $r$이고 $N + 1 - r = (r - 1)^2 - (r - 1) = s$이다. 그 (4)에 의해 $i > s$이면 $h^*_i(D_r) = 0$이고 $h^*_s(D_r) = 1$이다. $0$ 이상인 모든 정수 $n$에서 $L_{D_r^\circ}(n + r) = H_r(n) = L_{D_r}(n)$이므로 상호 법칙의 (5)의 (b)가 성립하고, 따라서 (a)가 성립한다.

**(5)의 증명.** $H_1(n) = 1$은 (2)의 증명에서 보았다. $H_2$는 차수가 $1$이고 $H_2(0) = 1$, (3)의 (i)에 의해 $H_2(-1) = 0$이므로 $H_2(x) = x + 1$이다.

$H_3$은 차수가 $4$이다. $H_3(0) = 1$이다. 행과 열의 합이 모두 $1$인 음이 아닌 정수 행렬은 행마다, 열마다 $1$이 하나씩 있고 나머지가 $0$이므로 치환행렬이고, $H_3(1) = 3! = 6$이다([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)). (3)의 (i)에 의해 $H_3(-1) = H_3(-2) = 0$이고 (ii)에 의해 $H_3(-3) = H_3(0) = 1$이다. $x$에서의 값이 $\frac{1}{8}(x + 1)(x + 2)(x^2 + 3x + 4)$인 함수도 4차 다항함수이고, $x = 1, 0, -1, -2, -3$에서 값이 차례로 $6, 1, 0, 0, 1$이다. 서로 다른 다섯 수에서 값이 같으므로 다항함수의 계수와 차수의 (7)의 (ii)에 의해 두 함수는 같다.

$n \ge 0$이면 $C(n + 2, 2) = \frac{(n + 2)(n + 1)}{2}$이고 $C(n + 3, 4) = \frac{(n + 3)(n + 2)(n + 1)n}{24}$이다([[binomial-coefficient|이항계수]]의 6과 2, [[factorial|계승]]). $n = 0$이면 두 식의 값은 $1$과 $0$이고 $n = 1$이면 $3$과 $1$이어서, 이항계수의 2만으로도 확인된다. 따라서
$$
\begin{aligned}
&3\,C(n + 3, 4) + C(n + 2, 2) \\
&\quad = \frac{(n + 1)(n + 2)}{8}\bigl(n(n + 3) + 4\bigr)
\end{aligned}
$$
이고 이것이 첫 식이다.
:::

## 예시와 반례

:::example[크기가 3 인 마방진의 개수]
(5)의 식에 넣으면 $H_3(0), H_3(1), H_3(2), H_3(3)$은 $1, 6, 21, 55$입니다. 치환행렬을 여러 개 더해도 마방진이 됩니다. 순서를 생각하지 않고 같은 것을 거듭 골라도 되게 $6$개의 치환행렬에서 고르는 방법은 두 개이면 $21$가지, 세 개이면 $56$가지입니다. $21$은 $H_3(2)$와 같고, $56$은 $H_3(3)$보다 하나 많습니다. 짝치환 세 개의 행렬을 더한 것과 홀치환 세 개의 행렬을 더한 것이 모든 성분이 $1$인 같은 행렬이기 때문입니다.
:::

:::example[블록에서 되찾기]
$r = 3$, $n = 15$이고 블록이 $\begin{pmatrix} 2 & 7 \\ 9 & 5 \end{pmatrix}$이면 되찾은 행렬은
$$
\begin{pmatrix} 2 & 7 & 6 \\ 9 & 5 & 1 \\ 4 & 3 & 8 \end{pmatrix}
$$
입니다. 구석의 $8$은 $(2 + 7 + 9 + 5) - 15$입니다. 이것은 $1$부터 $9$까지를 한 번씩 쓰고 대각선의 합까지 $15$인 마방진으로 잘 알려진 것입니다. 이 항목의 뜻으로는 합이 $15$인 $3 \times 3$ 마방진이 $H_3(15) = \tfrac{16 \cdot 17 \cdot 274}{8} = 9316$개 있습니다.
:::

:::example[크기가 2 인 경우]
$D_2$는 $0 \le x \le 1$인 $x \in \mathbb{R}$ 전체의 집합입니다. 합이 $n$인 $2 \times 2$ 마방진은 왼쪽 위 성분 $a$로 정해지고 $a$는 $0$부터 $n$까지이므로 $n + 1$개입니다. $H_2(-2 - n) = -(n + 1) = -H_2(n)$이고, 이것은 (3)의 (ii)에서 $r = 2$인 경우입니다.
:::

:::counterexample[행의 합만 정하면]
열의 합을 묻지 않고 행의 합만 $n$으로 하면 $2 \times 2$ 행렬은 $(n + 1)^2$개입니다. 이것도 다항식이고 $-1$에서 $0$이지만, 차수가 $(2 - 1)^2 = 1$이 아니라 $2$입니다. $-2 - n$을 넣으면 $(-n - 1)^2 = (n + 1)^2$이어서 (3)의 (ii)의 부호도 다릅니다. $(-1)^{r-1}$은 다포체의 차원에서 나온 부호입니다.
:::

## 확인 질문

:::check[h*-벡터로 구한 식]
(4)만 써서 $h^*(D_3)$를 구하고 $H_3(n)$을 이항계수 세 개의 합으로 적어 보세요.

---

$N = 4$이고 $s = 2$이므로 $h^*_3 = h^*_4 = 0$이고 $h^*_2 = h^*_0 = 1$입니다. h\*-벡터의 (1)에 의해 $h^*_1 = H_3(1) - 5 = 1$입니다. 따라서 $h^*(D_3) = (1, 1, 1, 0, 0)$이고 에르하르트의 정리의 (2)에 의해 $H_3(n) = C(n + 4, 4) + C(n + 3, 4) + C(n + 2, 4)$입니다. $n = 2$이면 $15 + 5 + 1 = 21$입니다.
:::

:::check[크기가 4 인 경우에 필요한 값]
$H_4(1)$, $H_4(2)$, $H_4(3)$을 직접 세어 알았다면 $H_4$를 정할 수 있습니까?

---

$H_4$의 차수는 $9$이므로 서로 다른 열 개의 점에서의 값이면 정해집니다. $H_4(0) = 1$이고, (3)에 의해 $H_4(-1) = H_4(-2) = H_4(-3) = 0$이며 $H_4(-4 - n) = -H_4(n)$입니다. $n = 0, 1, 2, 3$에서 $n$과 $-4 - n$의 값 여덟 개와 근 세 개를 합쳐 열한 개의 값을 알므로 정할 수 있습니다.
:::

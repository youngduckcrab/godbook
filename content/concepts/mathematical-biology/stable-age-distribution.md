---
title: 안정 나이 분포와 번식가
title_en: The Stable Age Distribution and Reproductive Values
aliases: [안정 나이 분포, 안정 연령 분포, 번식가, 총번식가, stable age distribution, stable population, reproductive value]
kind: theorem
field: mathematical-biology
msc: ["92D25", "15B48"]
level: undergrad
summary: 레슬리 행렬을 되풀이해 곱하는 모형에서 오랜 뒤의 나이 비율을 구한다. 행렬이 원시이면 어떤 나이 구성에서 출발하든 나이 비율은 하나의 분포로 다가가고 전체는 일정한 배율로 변한다. 나이마다 앞으로의 이바지를 재는 번식가를 식으로 구하고, 번식가로 무게를 둔 합은 처음부터 정확히 그 배율로 변함을 보인다. 원시가 아니면 나이 비율이 수렴하지 않는 출발이 있다.
requires: [leslie-matrix, irreducible-nonnegative-matrix, perron-frobenius-theorem, componentwise-order-on-rn, standard-inner-product, standard-basis, powers-of-a-primitive-matrix, limit-of-matrix-sequence, order-properties-of-reals, finite-sum-of-reals, spectral-radius, mathematical-induction, limits-preserve-inequalities, limit-of-sum-and-product]
proof: full
sources:
  - ref: li-schneider-perron-frobenius
    loc: "2절의 Theorem 2.4, p.4; 그 뒤의 stable, stationary, growth rate 의 정의와 두 문단, p.5; 5절의 주기적인 극한을 말한 문단과 레슬리 모형, p.10"
    checked: original
    note: "출처는 나이에 한정하지 않은 모형 x_k = P x_{k−1} 에서 말한다. P x = r x 인 양수 r 이 있는 벡터를 stable, P x = x 인 것을 stationary 라 하고, 이 말이 수학의 다른 곳의 안정과 맞지 않는다고 덧붙인다. 이 항목의 안정 나이 분포는 성분의 합이 1 인 stable 벡터이다. (4)는 Theorem 2.4 를 레슬리 행렬에 쓴 것이고, 원시라는 가정을 뺄 수 없다는 것은 출처도 p.5 에 적는다. 이 항목의 (5)는 그것을 나이 비율에 대하여 증명한 것이다. 반례 '세 걸음마다 되풀이되는 나이 비율' 은 출처가 5절(p.10)에서 기약 행렬의 모형에는 주기적인 뜻으로 안정한 개체군이 있다고 한 것에 해당하는 예이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 순재생산수의 등호 조건을 진술에 올리고 원시성 판정을 위수로 증명했다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n \times n$ 레슬리 행렬 $L$과 $b_k$, $s_k$, $l_k$는 [[leslie-matrix|레슬리 행렬과 오일러–로트카 방정식]]의 것이고, $r = \operatorname{spr}(L)$은 그 페론 근, $w$는 $w_k = l_kr^{-(k-1)}$인 페론 벡터이다(그 항목의 (3)). 원시 비음행렬은 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]], 왼쪽 페론 벡터는 [[perron-frobenius-theorem|페론–프로베니우스 정리]], $x \ge 0$은 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $e_j$는 [[standard-basis|표준기저]]의 것이다. $y \in \mathbb{R}^n$의 성분의 합을 $N(y) = y_1 + \cdots + y_n$으로 쓴다.

$x(0) \in \mathbb{R}^n$이 $x(0) \ge 0$, $x(0) \ne 0$을 만족한다고 하고, $0$ 이상인 정수 $t$마다 $x(t) = L^tx(0)$이라 하자. 곧 $x(t + 1) = Lx(t)$이다. 모든 $t$에서 $x(t) \ge 0$, $x(t) \ne 0$이므로 $N(x(t)) > 0$이다. 이때 $x_i(t)/N(x(t))$를 시각 $t$의 **나이 비율**이라 한다.

**안정 나이 분포.** 성분의 합이 $1$인 페론 벡터 $w/N(w)$를 $L$의 **안정 나이 분포**(stable age distribution)라 한다.

**번식가.** $L$의 왼쪽 페론 벡터 가운데 $u_1 = 1$인 것이 정확히 하나 있다. 그 $j$번째 성분 $u_j$를 나이 $j$의 **번식가**(reproductive value)라 한다.

1. (번식가의 식) 모든 $j \in \{1, \dots, n\}$에서
   $$
   u_j = \sum_{k=j}^{n} b_k\,\frac{l_k}{l_j}\,r^{-(k-j+1)}
   $$
   이다.
2. (번식가로 무게를 둔 합) 모든 $t \ge 0$에서 $\langle u, x(t) \rangle = r^t \langle u, x(0) \rangle$이고, $\langle u, x(0) \rangle > 0$이다. $L$이 원시가 아니어도 된다.
3. (안정 나이 분포에서 출발한 경우) 모든 $i$에서 나이 비율 $x_i(t)/N(x(t))$가 $t$와 상관없이 같은 것은 정확히 $x(0)$이 $w$의 양수배일 때이다. 이때 $x(t) = r^tx(0)$이다. $L$이 원시가 아니어도 된다.
4. (원시인 경우) $L$이 원시이면 모든 $i$에서 $t \to \infty$일 때
   $$
   \begin{aligned}
   \frac{x_i(t)}{r^t} &\to \frac{\langle u, x(0) \rangle}{\langle u, w \rangle}\,w_i, \\
   \frac{x_i(t)}{N(x(t))} &\to \frac{w_i}{N(w)}, \\
   \frac{N(x(t+1))}{N(x(t))} &\to r
   \end{aligned}
   $$
   이다.
5. (원시가 아닌 경우) $L$이 원시가 아니면 다음을 만족하는 $j \in \{1, \dots, n\}$이 있다: $x(0) = e_j$로 두면, 어떤 $i$에서 나이 비율 $x_i(t)/N(x(t))$가 $t \to \infty$일 때 수렴하지 않는다.
:::

:::english
The $n \times n$ Leslie matrix $L$ and the numbers $b_k$, $s_k$, $l_k$ are as in the item on Leslie matrices; $r = \operatorname{spr}(L)$ is its Perron root and $w$ is the Perron vector with $w_k = l_kr^{-(k-1)}$ (part (3) of that item). Primitive nonnegative matrices, left Perron vectors, the componentwise order $x \ge 0$, the standard inner product $\langle \cdot, \cdot \rangle$ and the standard basis vectors $e_j$ are as in the corresponding items. For $y \in \mathbb{R}^n$ write $N(y) = y_1 + \cdots + y_n$ for the sum of its entries.

Let $x(0) \in \mathbb{R}^n$ satisfy $x(0) \ge 0$ and $x(0) \ne 0$, and put $x(t) = L^tx(0)$ for every integer $t \ge 0$; that is, $x(t+1) = Lx(t)$. For every $t$ we have $x(t) \ge 0$ and $x(t) \ne 0$, so $N(x(t)) > 0$. The numbers $x_i(t)/N(x(t))$ are called the **age proportions** at time $t$.

**Stable age distribution.** The Perron vector $w/N(w)$, whose entries sum to $1$, is called the **stable age distribution** of $L$.

**Reproductive value.** There is exactly one left Perron vector $u$ of $L$ with $u_1 = 1$. Its $j$th entry $u_j$ is called the **reproductive value** of age $j$.

1. (Formula for the reproductive values) For every $j \in \{1, \dots, n\}$,
   $$
   u_j = \sum_{k=j}^{n} b_k\,\frac{l_k}{l_j}\,r^{-(k-j+1)}.
   $$
2. (The sum weighted by reproductive values) For every $t \ge 0$ we have $\langle u, x(t) \rangle = r^t \langle u, x(0) \rangle$, and $\langle u, x(0) \rangle > 0$. Here $L$ need not be primitive.
3. (Starting from the stable age distribution) The age proportion $x_i(t)/N(x(t))$ is, for every $i$, the same for all $t$ if and only if $x(0)$ is a positive multiple of $w$. In that case $x(t) = r^tx(0)$. Here $L$ need not be primitive.
4. (The primitive case) If $L$ is primitive, then for every $i$, as $t \to \infty$,
   $$
   \begin{aligned}
   \frac{x_i(t)}{r^t} &\to \frac{\langle u, x(0) \rangle}{\langle u, w \rangle}\,w_i, \\
   \frac{x_i(t)}{N(x(t))} &\to \frac{w_i}{N(w)}, \\
   \frac{N(x(t+1))}{N(x(t))} &\to r.
   \end{aligned}
   $$
5. (The non-primitive case) If $L$ is not primitive, then there is a $j \in \{1, \dots, n\}$ such that, for $x(0) = e_j$ and some $i$, the age proportion $x_i(t)/N(x(t))$ does not converge as $t \to \infty$.
:::

## 직관

여러 나이가 섞인 무리가 저마다 나이를 먹고 새 식구를 들이면, 처음의 나이 구성은 차츰 잊힙니다. 합창단에 비유해 봅시다. 해마다 정해진 비율로 단원이 그만두고 들어온다면, 처음에 누가 많았는지와 상관없이 세월이 지나면 기수별 비율이 일정해집니다. 전체 인원은 늘 수도 줄 수도 있지만 비율은 굳습니다. 그 굳은 비율이 안정 나이 분포입니다. $w_k = l_kr^{-(k-1)}$에서 $l_k$는 살아남은 몫이고, $r^{-(k-1)}$은 나이 $k$인 무리가 태어날 때 무리의 크기가 지금과 달랐던 것을 고치는 몫입니다. $r > 1$이면 나이 많은 무리가 태어날 때 태어난 수가 더 적었으므로 비율이 $l_k$보다 어린 쪽으로 기웁니다.

번식가 $u_j$는 나이 $j$인 한 단위가 앞으로 내놓을 것을 지금의 값으로 고쳐 더한 수입니다. 나이 $k$가 되는 몫이 $l_k/l_j$, 그때 내놓는 것이 $b_k$이고, 그것이 태어나 나이 $1$이 되기까지 $k - j + 1$걸음이 걸리므로 $r^{-(k-j+1)}$을 곱합니다. (4)의 첫째 극한을 보면 출발점에서 끝까지 남는 정보는 $\langle u, x(0) \rangle$ 하나입니다. 전체 수 $N(x(t))$는 처음에 들쭉날쭉할 수 있지만, 머릿수를 번식가로 무게를 두어 세면 (2)처럼 첫 걸음부터 정확히 $r$배씩 변합니다.

여기의 "안정"은 평형점이 안정하다고 할 때의 말과 다릅니다. [[equilibrium-and-stability|평형점과 안정성]]의 안정은 가까이에서 출발한 해가 계속 가까이 머문다는 성질입니다. 안정 나이 분포는 되풀이해도 비율이 바뀌지 않는 분포라는 뜻일 뿐이고, $r \ne 1$이면 $x(t)$ 자체는 한 점에 머물지 않습니다. 원시가 아닌 레슬리 행렬에도 안정 나이 분포는 있지만, (5)처럼 다른 곳에서 출발한 나이 비율이 그리로 다가가지 않을 수 있습니다.

## 증명

:::idea
왼쪽 고유벡터의 방정식을 마지막 나이부터 거꾸로 풀면 번식가의 식이 나온다. 번식가로 무게를 둔 합은 왼쪽 고유벡터의 성질 그대로이고, 원시일 때의 극한은 원시 비음행렬의 거듭제곱에 관한 정리이다. 원시가 아닌데 나이 비율이 늘 수렴한다면, 무게를 둔 합이 $r^t$에 비례하므로 $x(t)/r^t$까지 수렴하게 되어 그 정리에 어긋난다.
:::

:::hint
$L^Tu = ru$의 $j$번째 줄은 무엇인가요? 마지막 줄부터 풀어 보세요.
:::

:::hint
(5)에서는 나이 비율의 벡터와 $u$의 내적을 계산해 보세요.
:::

:::proof
"페론 (k)"는 [[perron-frobenius-theorem|페론–프로베니우스 정리]], "거듭제곱 (k)"는 [[powers-of-a-primitive-matrix|원시 비음행렬의 거듭제곱]], "극한 (k)"는 [[limit-of-matrix-sequence|행렬열의 극한]]의 번호이다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 계산하고 $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]이다. [[leslie-matrix|레슬리 행렬과 오일러–로트카 방정식]]의 (1)에 의해 $L$은 기약 비음행렬이므로, [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 (4)의 (i)을 되풀이하면 모든 $t$에서 $x(t) \ge 0$, $x(t) \ne 0$이다.

**정의가 뜻을 갖는 것.** $L^T$도 기약 비음행렬이고(기약 비음행렬과 원시 비음행렬의 (4)의 (ii)) 그 페론 근은 $r$이다([[spectral-radius|스펙트럼 반지름]]의 (1)의 (i)). $L$의 왼쪽 페론 벡터는 $L^T$의 페론 벡터이므로, 페론 (1)과 (2)에 의해 왼쪽 페론 벡터가 있고 둘은 서로 양수배이다. 첫째 성분이 양수이므로 그것으로 나누면 $u_1 = 1$인 것이 정확히 하나 나온다.

**(1)의 증명.** $L$의 $j$번째 열에는 첫째 행에 $b_j$가 있고, $j \le n - 1$이면 $j + 1$번째 행에 $s_j$가 더 있다($j = 1$일 때에도 두 자리는 다르다). 그러므로 $L^Tu = ru$와 $u_1 = 1$에서
$$
\begin{aligned}
ru_n &= b_n, \\
ru_j &= b_j + s_ju_{j+1} \quad (1 \le j \le n - 1)
\end{aligned}
$$
이다. $j = n$이면 $u_n = b_nr^{-1}$이고 이것은 진술의 식이다. $1 \le j \le n - 1$이고 $j + 1$에서 진술의 식이 성립한다고 하자. $l_{j+1} = s_jl_j$이므로 $s_j/l_{j+1} = 1/l_j$이고
$$
\begin{aligned}
r^{-1}s_ju_{j+1} &= \sum_{k=j+1}^{n} b_k\,\frac{s_jl_k}{l_{j+1}}\,r^{-(k-j)-1} \\
&= \sum_{k=j+1}^{n} b_k\,\frac{l_k}{l_j}\,r^{-(k-j+1)}
\end{aligned}
$$
이다. 여기에 $r^{-1}b_j$, 곧 $k = j$인 항을 더하면 $j$에서의 식이 된다. $n$에서 시작해 번호를 하나씩 줄이는 [[mathematical-induction|수학적 귀납법]]으로 모든 $j$에서 성립한다.

**(2)의 증명.** 페론 (1)에 의해 모든 $y \in \mathbb{R}^n$에서 $\langle u, Ly \rangle = r\langle u, y \rangle$이므로 귀납법으로 $\langle u, x(t) \rangle = r^t\langle u, x(0) \rangle$이다. $u > 0$이고 $x(0) \ge 0$, $x(0) \ne 0$이므로 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 (5)의 (ii)에 의해 $\langle u, x(0) \rangle > 0$이다.

**(3)의 증명.** $x(0) = cw$, $c > 0$이면 $Lw = rw$이므로 $x(t) = r^tcw = r^tx(0)$이고, 나이 비율은 모든 $t$에서 $w_i/N(w)$이다. 거꾸로 나이 비율이 모든 $t$에서 같으면 $t = 0$과 $t = 1$을 견주어 $Lx(0) = x(1) = \lambda x(0)$이다. 여기서 $\lambda = N(x(1))/N(x(0))$이다. 페론 (4)에 의해 $x(0)$은 페론 벡터이고, 페론 (2)에 의해 $w$의 상수배이며, 두 벡터의 성분이 모두 양수이므로 그 상수는 양수이다.

**(4)의 증명.** $L$에 거듭제곱 (3)을 쓴다. 첫째 극한은 그 (i)이고, 둘째와 셋째 극한은 그 (ii)이다.

**(5)의 증명.** $L$이 원시가 아니면 거듭제곱 (1)에 의해 행렬열 $\bigl((r^{-1}L)^t\bigr)_{t \ge 0}$은 수렴하지 않는다. 그러므로 $t$번째 항이 $r^{-t}(L^t)_{i,j}$인 수열이 수렴하지 않는 $i$, $j$가 있다. 이 $j$로 $x(0) = e_j$라 하면 $x_i(t)/r^t$은 수렴하지 않는다.

나이 비율이 모두 수렴한다고 가정하고, $k$마다 $x_k(t)/N(x(t))$의 극한을 $p_k$라 하자. [[limits-preserve-inequalities|극한과 부등식]]의 (1)에 의해 $p_k \ge 0$이고, 극한 (2)의 (i)에 의해 $p_1 + \cdots + p_n = 1$이므로 $p \ge 0$, $p \ne 0$이다. 따라서 ℝⁿ 의 성분별 순서의 (5)의 (ii)에 의해 $\langle u, p \rangle > 0$이다. (2)에 의해
$$
\begin{aligned}
\frac{r^tu_j}{N(x(t))} &= \frac{\langle u, x(t) \rangle}{N(x(t))} \\
&= \sum_{k=1}^{n} u_k\,\frac{x_k(t)}{N(x(t))}
\end{aligned}
$$
이고, 오른쪽은 $\langle u, p \rangle$로 수렴한다. 그러면 [[limit-of-sum-and-product|극한의 사칙연산]]의 (4)와 (5)에 의해
$$
\frac{x_i(t)}{r^t} = u_j\,\frac{x_i(t)/N(x(t))}{r^tu_j/N(x(t))}
$$
은 $u_jp_i/\langle u, p \rangle$로 수렴한다. 이것은 $i$와 $j$를 고른 것에 어긋난다. 그러므로 $x(0) = e_j$일 때 수렴하지 않는 나이 비율이 있다.
:::

## 예시와 반례

:::example[들쭉날쭉한 시작과 정확한 배율]
$b = (0, 1, 5)$, $s = (1/2, 2/5)$라 합시다(계산을 보이려고 만든 수입니다). $l = (1, 1/2, 1/5)$이고 $r \approx 1.1654$입니다. 번식가는 $u_3 = 5/r \approx 4.290$, $u_2 = (1 + \tfrac{2}{5}u_3)/r \approx 2.331$, $u_1 = 1$입니다. $x(0) = (100, 0, 0)$에서 출발하면
$$
\begin{aligned}
x(1) &= (0, 50, 0), \\
x(2) &= (50, 0, 20), \\
x(3) &= (100, 25, 0), \\
x(4) &= (25, 50, 10)
\end{aligned}
$$
입니다. 전체 수는 $100$, $50$, $70$, $125$, $85$로 오르내립니다. 그러나 번식가로 무게를 둔 합은 $100$, $116.5$, $135.8$, $158.3$, $184.4$로 매번 $r$배입니다. $2$와 $3$의 공약수인 자연수는 $1$뿐이라 $L$은 원시이고, 나이 비율은 안정 나이 분포 $(0.634, 0.272, 0.093)$으로 다가갑니다. $t = 12$에서 나이 비율은 약 $(0.608, 0.310, 0.082)$입니다.
:::

:::counterexample[세 걸음마다 되풀이되는 나이 비율]
$b = (0, 0, 6)$, $s = (1/2, 1/3)$이면 $r = 1$이고 $L$은 원시가 아닙니다. $x(0) = e_1$에서 출발하면 $x(1) = (0, 1/2, 0)$, $x(2) = (0, 0, 1/6)$, $x(3) = e_1$입니다. 나이 비율은 $e_1$, $e_2$, $e_3$을 차례로 되풀이하므로 수렴하지 않습니다. 안정 나이 분포는 $w = (1, 1/2, 1/6)$을 $5/3$으로 나눈 $(0.6, 0.3, 0.1)$이고, 여기서 출발할 때에는 비율이 그대로입니다. 번식가는 $u = (1, 2, 6)$이고, 무게를 둔 합은 $x(1)$에서도 $x(2)$에서도 $1$입니다.
:::

## 확인 질문

:::check[$n = 1$이면 안정 나이 분포와 번식가는 무엇인가?]
나이가 하나뿐이므로 안정 나이 분포는 성분이 $1$ 하나인 벡터이고 번식가는 $u_1 = 1$입니다. (1)의 식은 $u_1 = b_1/r = 1$이 되어 $r = b_1$과 맞습니다. (2)는 $x(t) = b_1^tx(0)$이라는 말입니다.
:::

:::check[번식가가 가장 큰 나이는 언제나 나이 $1$인가?]
아닙니다. 위의 첫 예에서는 $u_3 > u_2 > u_1$입니다. 어린 무리는 번식할 나이까지 살아남는 몫만큼 깎이고, 기다리는 걸음 수만큼도 깎이기 때문입니다($r > 1$일 때). 거꾸로 $b = (2, 1)$, $s_1 = 1/2$이면 $u_2 = 1/r$이고 $r > 2$이므로 나이 $1$의 번식가가 더 큽니다.
:::

---
title: 푸리에–모츠킨 소거
title_en: Fourier–Motzkin Elimination
aliases: [푸리에-모츠킨 소거법, 일차부등식계의 소거, 다면체의 사영, Fourier-Motzkin elimination, projection of a polyhedron]
kind: theorem
field: convex-geometry
msc: ["52B55", "15A39"]
level: undergrad
summary: 일차부등식계 Ax ≤ b 에서 변수 하나를 없애는 일은 성분이 0 이상인 행렬 M 을 왼쪽에 곱하는 일로 할 수 있고, 이 M 은 b 에 따르지 않는다. 되풀이하면 변수를 몇 개든 없앨 수 있고, 모두 없애면 MA = O 이면서 Ax ≤ b 의 해가 있는 것이 정확히 Mb ≥ 0 일 때인 M ≥ O 를 얻는다. 따라서 다면체의 사영과 선형사상에 의한 상은 다면체이다.
requires: [finite-set, image-of-finite-set, mathematical-induction, maximum-of-finite-set, sum-over-a-finite-set, real-number-arithmetic, order-properties-of-reals, real-function-space, finite-sum-of-vectors, standard-basis, linear-map, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, matrix-of-a-linear-map, system-of-linear-equations, standard-inner-product, rn-identifications-and-concatenation, stochastic-matrix, componentwise-order-on-rn, polyhedron]
proof: full
sources:
  - ref: nathanson-polytopes-farkas
    loc: "3. Projections, Theorem 1, pp.3–4; 증명 뒤의 문장, p.5"
    checked: original
    note: "출처의 Theorem 1 은 다면체의 사영이 다면체라는 것이고 p.5 에서 증명의 방법이 'sometimes called Fourier-Motzkin elimination' 이라고 적는다. 증명은 없앨 좌표의 계수의 부호로 부등식을 셋으로 나누고 계수로 나눈 뒤 하계와 상계를 견주는 것이며, 부등식이 없는 쪽의 최댓값과 최솟값을 −∞ 와 ∞ 로 약속한다. 이 항목의 (1)은 같은 나누기를 쓰되, 계수로 나누지 않고 두 부등식에 0 이상인 수를 곱해 더한 것을 행렬 M 으로 적고, 상계나 하계가 없는 경우를 따로 다룬다. 새 부등식의 개수가 두 부호의 부등식의 개수의 곱에 계수가 0 인 것의 개수를 더한 것이라는 문장(p.4)은 확인 질문 '부등식 여섯 개 가운데 없앨 변수의 계수가 양수인 것이 셋, 음수인 것이 셋이면 새 부등식은 많아야 몇 개입니까?'의 셈과 같다. 출처의 사영은 앞쪽 좌표를 지우고 이 항목의 (4)의 (i)은 뒤쪽 좌표를 지운다. 이 차이를 빼면 (4)의 (i)이 출처의 Theorem 1 이다."
  - ref: gallier-convex-sets
    loc: "4.4 Fourier-Motzkin Elimination and Cones, Proposition 4.20, p.62; Proposition 4.22, p.63"
    checked: original
    note: "출처의 Proposition 4.22 는 C = {x : Ax ≤ 0} 일 때 x + te_k 가 C 에 드는 t 가 있는 x 전체를, k번째 성분이 0 인 행 a_i 와 부호가 다른 짝마다의 a_{ik}a_j − a_{jk}a_i 를 행으로 하는 행렬로 적는다. (1)에서 b = 0 인 경우이고, 이 행들은 이 항목의 MA 의 행과 같다(MA 에는 영벡터인 행이 하나 더 있을 수 있다). 출처는 증명을 싣지 않고 Ziegler 의 책을 보라고 한다. Proposition 4.20 은 같은 식으로 생성원으로 정한 볼록 뿔과 좌표 초평면의 교집합을 다룬다. 단계마다 부등식이 짝의 수만큼 늘 수 있다는 말도 p.63 에 있다."
  - ref: kager-farkas-closed-cones
    loc: "p.1"
    checked: original
    note: "출처는 닫힌 볼록집합 {(x, y) : −1 < x < 1, y ≤ ln(1 − x²)} 의 첫째 좌표로의 사영이 열린구간 (−1, 1) 이라는 예로, 닫힌집합의 선형사상에 의한 상이 닫혀 있지 않을 수 있다고 적는다. 반례 '$x_1 x_2 \\ge 1$인 점들의 첫째 좌표'는 같은 현상을 다른 집합으로 보인다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$, $p$는 자연수이다. 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이고, 행렬의 $M \ge O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 성분별 순서의 것으로 모든 성분이 $0$ 이상이라는 뜻이다. $e_1, \dots, e_n$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]]이고, 다면체는 [[polyhedron|다면체]]의 것이다. $O$는 자리에 맞는 크기의 영행렬이다.

1. (변수 하나를 없애기) $A$가 $m \times n$ [[matrix|행렬]]이고 $k \in \{1, \dots, n\}$이라 하자. 그러면 다음 셋을 만족하는 자연수 $q$와 $q \times m$ 행렬 $M$이 있다.
   - (i) $M \ge O$이다.
   - (ii) $MA$의 $k$번째 열은 영벡터이다.
   - (iii) 모든 $b \in \mathbb{R}^m$과 모든 $x \in \mathbb{R}^n$에 대하여, $A(x + te_k) \le b$인 실수 $t$가 있는 것은 정확히 $(MA)x \le Mb$일 때이다.

   $M$은 $A$와 $k$만 보고 잡은 것이고 $b$와 $x$에 따르지 않는다.
2. (변수 여러 개를 없애기) $A$가 $m \times n$ 행렬이고 $B$가 $m \times p$ 행렬이라 하자. 그러면 $M \ge O$이고 $MB = O$이며, 모든 $b \in \mathbb{R}^m$과 모든 $x \in \mathbb{R}^n$에 대하여 $Ax + By \le b$인 $y \in \mathbb{R}^p$가 있는 것이 정확히 $(MA)x \le Mb$일 때인 자연수 $q$와 $q \times m$ 행렬 $M$이 있다.
3. (모든 변수를 없애기) $A$가 $m \times n$ 행렬이라 하자. 그러면 $M \ge O$이고 $MA = O$이며, 모든 $b \in \mathbb{R}^m$에 대하여 일차부등식계 $Ax \le b$의 해 $x \in \mathbb{R}^n$이 있는 것이 정확히 $Mb \ge 0$일 때인 자연수 $q$와 $q \times m$ 행렬 $M$이 있다.
4. (사영과 선형상)
   - (i) $A$, $B$가 (2)와 같고 $b \in \mathbb{R}^m$이면, $Ax + By \le b$인 $y \in \mathbb{R}^p$가 있는 $x \in \mathbb{R}^n$ 전체의 집합은 $\mathbb{R}^n$의 다면체이다. 따라서 $P$가 $\mathbb{R}^{n+p}$의 다면체이면, [[rn-identifications-and-concatenation|이어 붙인 벡터]] $x \frown y$가 $P$에 드는 $y \in \mathbb{R}^p$가 있는 $x \in \mathbb{R}^n$ 전체의 집합은 $\mathbb{R}^n$의 다면체이다.
   - (ii) $P$가 $\mathbb{R}^n$의 다면체이고 $T : \mathbb{R}^n \to \mathbb{R}^p$가 [[linear-map|선형사상]]이면 $T(P)$는 $\mathbb{R}^p$의 다면체이다.
:::

:::english
Here $m$, $n$, $p$ are natural numbers. Between vectors $\le$ is the componentwise order, and $M \ge O$ means that every entry of the matrix $M$ is nonnegative. $e_1, \dots, e_n$ is the standard basis of $\mathbb{R}^n$, and $O$ is the zero matrix of the appropriate size.

1. (Eliminating one variable) Let $A$ be an $m \times n$ matrix and $k \in \{1, \dots, n\}$. There are a natural number $q$ and a $q \times m$ matrix $M$ such that
   - (i) $M \ge O$;
   - (ii) the $k$-th column of $MA$ is zero;
   - (iii) for all $b \in \mathbb{R}^m$ and all $x \in \mathbb{R}^n$, there is a real number $t$ with $A(x + te_k) \le b$ exactly when $(MA)x \le Mb$.

   The matrix $M$ is found from $A$ and $k$ alone and does not depend on $b$ or $x$.
2. (Eliminating several variables) Let $A$ be an $m \times n$ matrix and $B$ an $m \times p$ matrix. There are a natural number $q$ and a $q \times m$ matrix $M$ with $M \ge O$ and $MB = O$ such that for all $b \in \mathbb{R}^m$ and all $x \in \mathbb{R}^n$, there is $y \in \mathbb{R}^p$ with $Ax + By \le b$ exactly when $(MA)x \le Mb$.
3. (Eliminating all variables) Let $A$ be an $m \times n$ matrix. There are a natural number $q$ and a $q \times m$ matrix $M$ with $M \ge O$ and $MA = O$ such that for all $b \in \mathbb{R}^m$, the system $Ax \le b$ has a solution $x \in \mathbb{R}^n$ exactly when $Mb \ge 0$.
4. (Projections and linear images)
   - (i) With $A$, $B$ as in (2) and $b \in \mathbb{R}^m$, the set of all $x \in \mathbb{R}^n$ for which there is $y \in \mathbb{R}^p$ with $Ax + By \le b$ is a polyhedron in $\mathbb{R}^n$. Hence, if $P$ is a polyhedron in $\mathbb{R}^{n+p}$, the set of all $x \in \mathbb{R}^n$ such that the concatenation $x \frown y$ lies in $P$ for some $y \in \mathbb{R}^p$ is a polyhedron in $\mathbb{R}^n$.
   - (ii) If $P$ is a polyhedron in $\mathbb{R}^n$ and $T : \mathbb{R}^n \to \mathbb{R}^p$ is a linear map, then $T(P)$ is a polyhedron in $\mathbb{R}^p$.
:::

## 직관

연립방정식에서는 한 식의 몇 배를 다른 식에 더해 변수를 없앱니다. 부등식에서도 같은 일을 하되, 곱하는 수가 $0$ 이상이어야 부등호의 방향이 지켜집니다. 그래서 없앨 변수의 계수가 양수인 부등식과 음수인 부등식을 하나씩 짝지어야 합니다. $x_k$의 계수가 양수인 부등식은 $x_k$의 상계를, 음수인 부등식은 하계를 줍니다. 나머지 변수의 값을 정해 두었을 때 $x_k$를 넣을 자리가 있는 것은 정확히 $x_k$가 나오지 않는 부등식이 모두 성립하고 모든 하계가 모든 상계 이하일 때이고, 하계와 상계의 짝마다 부등식이 하나씩 나옵니다.

기하로 보면 변수 하나를 없애는 것은 다면체를 그 좌표축 방향으로 비추어 그림자를 얻는 일입니다. 입체의 그림자가 다시 유한 개의 일차부등식으로 정해진다는 것이 (4)의 내용입니다. 일반의 닫힌 볼록집합에서는 그림자가 닫혀 있지 않을 수도 있으므로, 이 사실에는 부등식이 유한 개이고 일차라는 것이 쓰입니다. 유한 개라는 것은 하계 가운데 가장 큰 것과 상계 가운데 가장 작은 것이 있다는 데에, 일차라는 것은 $t$에 관한 조건이 하계와 상계로 바뀐다는 데에 쓰입니다.

이 항목의 진술에서 눈여겨볼 것은 $M$이 $b$를 보기 전에 정해진다는 것입니다. 새로 생긴 부등식은 모두 원래 부등식에 $0$ 이상인 수를 곱해 더한 것이고, 그 곱한 수를 $M$의 행이 기록합니다. 모든 변수를 없애면 $0 \le (\text{수})$ 꼴의 부등식만 남습니다. 해가 없으면 그 가운데 거짓인 것이 있고, 그것을 만든 $M$의 행이 해가 없다는 증거가 됩니다.

## 증명

:::idea
(1)에서는 $a_{i,k} = 0$인 부등식은 그대로 두고, $a_{i,k} > 0 > a_{j,k}$인 짝 $(i, j)$마다 $i$번째 부등식에 $-a_{j,k}$를, $j$번째 부등식에 $a_{i,k}$를 곱해 더한다. 이 곱하는 수들을 행으로 모은 것이 $M$이다. 짝이 없을 때에도 행이 하나는 있도록 영벡터인 행을 늘 넣는다. 거꾸로 새 부등식들이 모두 성립하면 하계의 최댓값을 $t$로 잡는다. (2)는 없앨 변수의 개수에 대한 귀납이고, (3)과 (4)는 (2)를 알맞은 행렬에 쓴 것이다.
:::

:::hint
(1)에서 $d = b - Ax$로 두면 조건 $A(x + te_k) \le b$는 모든 $i$에서 $ta_{i,k} \le d_i$라는 것입니다. $a_{i,k}$의 부호에 따라 이것은 $t$에 관한 어떤 조건입니까?
:::

:::hint
(2)에서 변수가 $p + 1$개일 때, 마지막 변수 하나를 잠시 $x$ 쪽으로 옮겨 놓고 나머지 $p$개를 먼저 없애 보세요. 귀납 가정이 모든 $n$에 대한 것이어야 하는 까닭도 생각해 보세요.
:::

:::proof
[[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의 성질 (4)의 (i)"처럼 쓴다.

**(1)의 증명.** $J_0$, $J_+$, $J_-$를 각각 $a_{i,k} = 0$, $a_{i,k} > 0$, $a_{i,k} < 0$인 $i \in \{1, \dots, m\}$ 전체의 집합이라 하자. 공집합인 것이 있어도 된다. $\mathbb{R}^m$의 표준기저도 $e_1, \dots, e_m$으로 쓴다. $R \subseteq \mathbb{R}^m$을 다음 벡터들로 이루어진 집합이라 하자.

- (가) 영벡터 $0$
- (나) $i \in J_0$마다 $e_i$
- (다) $i \in J_+$이고 $j \in J_-$인 짝 $(i, j)$마다 $a_{i,k}\,e_j - a_{j,k}\,e_i$

$R$은 유한집합이다. $\{1, \dots, m\}$과 $\{1, \dots, m\} \times \{1, \dots, m\}$은 유한집합이고([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)), (나)와 (다)의 벡터 전체는 각각 그 부분집합의 [[image-of-finite-set|상]]이며, 유한집합의 합집합은 유한집합이기 때문이다(유한집합 위의 합의 (5)의 (iv)). 또 $0 \in R$이므로 $R$의 원소의 개수 $q$는 $1$ 이상이다. 전단사 $h : \{1, \dots, q\} \to R$를 하나 잡고([[finite-set|유한집합]]), $l$번째 행이 $h(l)$인 $q \times m$ 행렬을 $M$이라 하자([[matrix|행렬]]의 (4)로 열이 $h(1), \dots, h(q)$인 행렬을 얻어 전치하면 된다).

(i) $i \in J_+$이고 $j \in J_-$이면 $a_{i,k} > 0$이고 $-a_{j,k} > 0$이므로 (다)의 벡터는 성분이 $0$ 이상이다. (가), (나)도 그러하므로 $M \ge O$이다.

(ii) $M\mathbf{a}_k$의 $l$번째 값은 $\langle h(l), \mathbf{a}_k \rangle$이고([[standard-inner-product|표준내적]]의 (3)), 이것이 $MA$의 $k$번째 열의 $l$번째 값이다([[matrix-product|행렬의 곱]]의 정의). $r = 0$이면 $\langle r, \mathbf{a}_k \rangle = 0$이고, $r = e_i$ ($i \in J_0$)이면 $\langle r, \mathbf{a}_k \rangle = a_{i,k} = 0$이며, $r$이 (다)의 벡터이면
$$
\langle r, \mathbf{a}_k \rangle = a_{i,k}a_{j,k} - a_{j,k}a_{i,k} = 0
$$
이다. 따라서 $MA$의 $k$번째 열은 영벡터이다.

(iii) $b \in \mathbb{R}^m$과 $x \in \mathbb{R}^n$이 주어졌다고 하자. $d = b - Ax$로 둔다. 실수 $t$에 대하여 $A(x + te_k) = Ax + t\mathbf{a}_k$이므로([[matrix-vector-product|행렬과 벡터의 곱]]의 (2), (3)), $A(x + te_k) \le b$인 것은 정확히 모든 $i$에서 $ta_{i,k} \le d_i$일 때이다. 이것은 다음 셋이 모두 성립한다는 것과 같다(순서의 성질 (4)의 (iii)과 (6)의 (i)에 의해 양수 $a_{i,k}$로 나누면 부등호의 방향이 유지되고, 음수 $a_{j,k}$로 나누면 바뀐다).

- (라) 모든 $i \in J_0$에서 $0 \le d_i$이다.
- (마) 모든 $i \in J_+$에서 $t \le \dfrac{d_i}{a_{i,k}}$이다.
- (바) 모든 $j \in J_-$에서 $\dfrac{d_j}{a_{j,k}} \le t$이다.

한편 $(MA)x = M(Ax)$이므로 $(MA)x \le Mb$인 것은 정확히 $Md \ge 0$일 때, 곧 모든 $r \in R$에서 $\langle r, d \rangle \ge 0$일 때이다. (가)의 벡터에서는 늘 성립하고, (나)의 벡터에서는 (라)이며, (다)의 벡터에서는 $a_{i,k}d_j - a_{j,k}d_i \ge 0$이다. $a_{i,k}(-a_{j,k}) > 0$으로 나누면 마지막 것은
$$
\frac{d_j}{a_{j,k}} \le \frac{d_i}{a_{i,k}}
$$
와 같은 말이다. 곧 $(MA)x \le Mb$인 것은 정확히 다음이 성립할 때이다.

- (사) (라)가 성립하고, 모든 $i \in J_+$와 $j \in J_-$에서 $\dfrac{d_j}{a_{j,k}} \le \dfrac{d_i}{a_{i,k}}$이다.

(라), (마), (바)를 만족하는 $t$가 있으면 $\frac{d_j}{a_{j,k}} \le t \le \frac{d_i}{a_{i,k}}$이므로 (사)가 성립한다. 거꾸로 (사)가 성립한다고 하자. $J_- \ne \emptyset$이면 $t$를 공집합이 아닌 유한집합 $\left\{\frac{d_j}{a_{j,k}} : j \in J_-\right\}$의 [[maximum-of-finite-set|최댓값]]으로 둔다. 그러면 (바)가 성립하고, (사)와 유한집합의 최댓값과 최솟값의 (5)에 의해 (마)도 성립한다. $J_- = \emptyset$이고 $J_+ \ne \emptyset$이면 $t$를 $\left\{\frac{d_i}{a_{i,k}} : i \in J_+\right\}$의 최솟값으로 둔다. (마)가 성립하고 (바)는 조건이 없다. $J_- = J_+ = \emptyset$이면 $t = 0$으로 둔다. (마)와 (바)에 조건이 없다. 세 경우 모두 (라)–(바)를 만족하는 $t$를 얻었다.

**(2)의 증명.** $p$에 대한 [[mathematical-induction|수학적 귀납법]]으로 다음을 보인다. 모든 자연수 $m$, $n$과 모든 $m \times n$ 행렬 $A$, $m \times p$ 행렬 $B$에 대하여 (2)의 $q$와 $M$이 있다.

$p = 1$이라 하자. [[system-of-linear-equations|이어 붙인 행렬]] $(A \mid B)$는 $m \times (n + 1)$ 행렬이다. (1)을 이 행렬과 $k = n + 1$에 써서 $M$을 얻는다. 연립일차방정식의 (4)에 의해 $M(A \mid B) = (MA \mid MB)$이고 그 $(n + 1)$번째 열이 영벡터이므로 $MB = O$이다. $x \in \mathbb{R}^n$이면, $\mathbb{R}^1$의 원소는 모두 $te_1$ ($t \in \mathbb{R}$)의 꼴이고 $x \frown te_1 = (x \frown 0) + te_{n+1}$이므로(이어 붙인 벡터의 (4)의 (ii), (iv)) [[polyhedron|다면체]]의 (1)의 (iii)에 의해
$$
\begin{aligned}
&Ax + B(te_1) \\
&\quad = (A \mid B)\bigl((x \frown 0) + te_{n+1}\bigr)
\end{aligned}
$$
이다. 따라서 $Ax + By \le b$인 $y \in \mathbb{R}^1$이 있는 것은 정확히 $(MA \mid MB)(x \frown 0) \le Mb$일 때이고, 왼쪽은 $(MA)x + (MB)0 = (MA)x$이다.

$p$에서 성립한다고 하고 $B$를 $m \times (p + 1)$ 행렬이라 하자. $B$의 처음 $p$개의 열로 된 $m \times p$ 행렬을 $B'$, 마지막 열을 첫째 열로 갖는 $m \times 1$ 행렬을 $D$라 하면 $B = (B' \mid D)$이다. $y = y' \frown te_1$ ($y' \in \mathbb{R}^p$, $t \in \mathbb{R}$)이면 다면체의 (1)의 (iii)에 의해
$$
\begin{aligned}
&Ax + By \\
&\quad = Ax + B'y' + D(te_1) \\
&\quad = (A \mid D)(x \frown te_1) + B'y'
\end{aligned}
$$
이다. 귀납 가정을 $m \times (n + 1)$ 행렬 $(A \mid D)$와 $B'$에 쓰면 $M_1 \ge O$이고 $M_1B' = O$인 $q_1 \times m$ 행렬 $M_1$이 있어, 정해진 $b$, $x$, $t$에 대하여 $(A \mid D)(x \frown te_1) + B'y' \le b$인 $y'$이 있는 것은 정확히
$$
\begin{aligned}
&(M_1(A \mid D))(x \frown te_1) \\
&\quad = (M_1A)x + (M_1D)(te_1) \\
&\quad \le M_1b
\end{aligned}
$$
일 때이다. 이제 $p = 1$인 경우를 $q_1 \times n$ 행렬 $M_1A$와 $q_1 \times 1$ 행렬 $M_1D$에 쓰면 $M_2 \ge O$이고 $M_2(M_1D) = O$인 $q \times q_1$ 행렬 $M_2$가 있어, 이 부등식을 만족하는 $t$가 있는 것은 정확히 $(M_2(M_1A))x \le M_2(M_1b)$일 때이다. $M = M_2M_1$로 두자. [[matrix-product-properties|행렬 곱의 성질]]의 (1)과 행렬의 곱의 (1)에 의해 이 부등식은 $(MA)x \le Mb$이다. 확률벡터와 전이행렬의 (4)의 (ii)에 의해 $M \ge O$이고, $MB = (M_2(M_1B') \mid M_2(M_1D)) = O$이다. 모든 $y \in \mathbb{R}^{p+1}$은 $y' \frown te_1$의 꼴이므로(이어 붙인 벡터의 (4)의 (i)) $M$이 구하는 행렬이다.

**(3)의 증명.** (2)를 $m \times 1$ 영행렬과 $m \times n$ 행렬 $A$에 쓴다((2)의 $A$ 자리에 $O$를, $B$ 자리에 $A$를 넣는다). $M \ge O$이고 $MA = O$인 $M$이 있어, $x = 0 \in \mathbb{R}^1$에 대하여 $O0 + Ay \le b$인 $y \in \mathbb{R}^n$이 있는 것은 정확히 $0 = (MO)0 \le Mb$일 때이다.

**(4)의 증명.** (i) 첫 문장은 (2)에서 나온다. 그 집합은 $\{x \in \mathbb{R}^n : (MA)x \le Mb\}$이다. $P = \{z \in \mathbb{R}^{n+p} : Cz \le b\}$이고 $C$가 $m \times (n + p)$ 행렬이면, 연립일차방정식의 (3)에 의해 $C = (A \mid B)$인 $m \times n$ 행렬 $A$와 $m \times p$ 행렬 $B$가 있고 $C(x \frown y) = Ax + By$이므로(다면체의 (1)의 (iii)) 첫 문장을 쓸 수 있다.

(ii) $P = \{x \in \mathbb{R}^n : Ax \le b\}$이고 $A$가 $m \times n$ 행렬이라 하자. $[T]$는 [[matrix-of-a-linear-map|선형사상의 행렬]]이다. $u \in \mathbb{R}^p$가 $T(P)$에 드는 것은 정확히 $[T]x = u$이고 $Ax \le b$인 $x \in \mathbb{R}^n$이 있을 때이다. 이 조건은 $-u + [T]x \le 0$, $u + (-[T])x \le 0$, $Ax \le b$를 합친 것이므로(성분별 순서의 (1)의 (i)과 (2)의 (iii)), 다면체의 (1)의 (ii)와 성분별 순서의 (7)에 의해
$$
\begin{aligned}
&\begin{pmatrix} -I_p \\ I_p \\ O \end{pmatrix} u + \begin{pmatrix} [T] \\ -[T] \\ A \end{pmatrix} x \\
&\quad \le (0 \frown 0) \frown b
\end{aligned}
$$
이다($O$는 $m \times p$ 영행렬). 따라서 (i)의 첫 문장에 의해 $T(P)$는 $\mathbb{R}^p$의 다면체이다.
:::

## 예시와 반례

:::example[부등식 네 개에서 $x_2$를 없애기]
다음 일차부등식계를 봅시다.
$$
\begin{aligned}
-x_1 + x_2 &\le 1, \\
x_1 + 2x_2 &\le 8, \\
-x_2 &\le -1, \\
x_1 &\le 5
\end{aligned}
$$
$x_2$의 계수는 차례로 $1, 2, -1, 0$이므로 $J_0 = \{4\}$, $J_+ = \{1, 2\}$, $J_- = \{3\}$입니다. 짝 $(1, 3)$에서는 $a_{1,2}e_3 - a_{3,2}e_1 = e_1 + e_3$, 짝 $(2, 3)$에서는 $a_{2,2}e_3 - a_{3,2}e_2 = e_2 + 2e_3$을 얻습니다. 따라서 $M$과 새 부등식은
$$
\begin{gathered}
M = \begin{pmatrix} 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 2 & 0 \end{pmatrix}, \\
0 \le 0, \quad x_1 \le 5, \\
-x_1 \le 0, \quad x_1 \le 6
\end{gathered}
$$
입니다. 원래 부등식계의 해집합을 $x_1$축에 비춘 그림자는 $0 \le x_1 \le 5$입니다. 예를 들어 $x_1 = 5$이면 $x_2$의 하계는 $1$, 상계는 $6$과 $\frac{3}{2}$이므로 $x_2 = 1$을 넣을 수 있습니다. $x_1 = -1$이면 상계 $0$이 하계 $1$보다 작아 넣을 $x_2$가 없습니다.
:::

:::example[같은 $A$에서 모든 변수를 없앤 뒤의 판정]
앞의 예에서 우변을 일반의 $b = (b_1, b_2, b_3, b_4)$로 두면 $x_2$를 없앤 부등식은 $0 \le 0$, $x_1 \le b_4$, $-x_1 \le b_1 + b_3$, $x_1 \le b_2 + 2b_3$입니다. $x_1$을 다시 없애면 $x_1$의 계수가 음수인 것은 하나뿐이므로 짝이 둘이고, 자명한 부등식 $0 \le 0$을 빼면
$$
\begin{aligned}
0 &\le b_1 + b_3 + b_4, \\
0 &\le b_1 + b_2 + 3b_3
\end{aligned}
$$
가 남습니다. 곧 이 $A$에 대하여 $Ax \le b$의 해가 있는 것은 정확히 이 두 부등식이 성립할 때입니다. $b = (1, 8, -1, 5)$이면 두 값은 $5$와 $6$입니다. 우변의 $b_3$을 $-1$에서 $-4$로 바꾸면 둘째 값이 $1 + 8 - 12 = -3$이므로 해가 없습니다.
:::

:::counterexample[$x_1 x_2 \ge 1$인 점들의 첫째 좌표]
$K = \{x \in \mathbb{R}^2 : x_1 > 0,\ x_1x_2 \ge 1\}$은 닫힌 볼록집합입니다. 먼저 볼록인 것을 봅시다. $x, y \in K$이고 $0 \le s \le 1$이면 $x_2 \ge x_1^{-1}$, $y_2 \ge y_1^{-1}$이므로 $x_1y_2 + y_1x_2 \ge \frac{x_1}{y_1} + \frac{y_1}{x_1} \ge 2$이고
$$
\begin{aligned}
&((1 - s)x_1 + sy_1)((1 - s)x_2 + sy_2) \\
&\quad \ge (1 - s)^2 + s^2 + 2s(1 - s) \\
&\quad = 1
\end{aligned}
$$
입니다. 닫혀 있는 것은 $K = \{x : x_1 \ge 0,\ x_1x_2 \ge 1\}$로 써도 같은 집합이고($x_1 = 0$이면 $x_1x_2 = 0$입니다) 두 조건이 연속함수의 $\ge$ 꼴이기 때문입니다.

$K$를 첫째 좌표로 비춘 그림자는 $\{x_1 : x_1 > 0\}$이고, 이것은 닫혀 있지 않으므로 다면체가 아닙니다. 다면체가 아닌 닫힌 볼록집합에는 (4)의 결론이 성립하지 않을 수 있습니다. (1)의 증명을 따라가 보면, $K$는 일차부등식 무한 개로 적히고 각 $x_1 > 0$에서 $x_2$의 하계는 $x_1^{-1}$이지만 $x_1$이 $0$에 가까워질 때 이 하계가 한없이 커집니다.
:::

## 확인 질문

:::check[$A$의 $k$번째 열의 성분이 모두 양수이면 (1)의 증명에서 만든 $M$은 어떤 행렬입니까?]
$J_0$과 $J_-$가 공집합이므로 $R = \{0\}$이고, $M$은 $1 \times m$ 영행렬입니다. (iii)의 조건 $(MA)x \le Mb$는 $0 \le 0$이라 늘 성립합니다. $x_k$의 하계가 하나도 없어서, 나머지 변수가 무엇이든 $x_k$를 충분히 작게 잡으면 모든 부등식이 성립한다는 뜻입니다. 영벡터인 행을 넣지 않았다면 이 경우에 행렬을 적을 수 없습니다.
:::

:::check[부등식 여섯 개 가운데 없앨 변수의 계수가 양수인 것이 셋, 음수인 것이 셋이면 새 부등식은 많아야 몇 개입니까?]
짝이 $3 \cdot 3 = 9$개이므로 자명한 $0 \le 0$을 빼고 많아야 $9$개입니다. 변수는 하나 줄었지만 부등식은 늘 수 있습니다. 여섯 개 모두 계수가 $0$이면 부등식은 그대로 여섯 개이고, 여섯 개 모두 계수가 양수이면 자명한 것만 남습니다.
:::

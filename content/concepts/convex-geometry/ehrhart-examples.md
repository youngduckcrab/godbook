---
title: 에르하르트 다항식의 예
title_en: Examples of Ehrhart Polynomials
aliases: [정육면체의 에르하르트 다항식, 표준 단체의 에르하르트 다항식, 교차다포체의 에르하르트 다항식, 음의 계수를 갖는 에르하르트 다항식, Ehrhart polynomial of the cube, Ehrhart polynomial of the cross-polytope, Reeve tetrahedron Ehrhart polynomial]
kind: theorem
field: convex-geometry
msc: ["52B20", "05A15"]
level: undergrad
summary: "정육면체, 표준 단체, 교차다포체, 리브의 사면체의 에르하르트 다항식과 h*-벡터를 구한다. 정육면체의 h*-벡터는 하강의 수로 치환을 센 것이고, 교차다포체의 h*-벡터는 이항계수이다. 리브의 사면체에서는 에르하르트 다항식의 일차 계수가 음수일 수 있다."
requires: [standard-basis, geometric-simplex, polytope, polytope-face-examples, relative-interior-of-a-polytope, symmetric-group, number-of-functions, number-of-subsets-of-given-size, number-of-multisets, binomial-coefficient, binomial-theorem, polynomial-function, coefficients-of-polynomial-function, formal-power-series, invertible-formal-power-series, half-open-decomposition, half-open-decomposition-examples, reeve-tetrahedra, lattice-polytope-and-counting-function, ehrhart-theorem, h-star-vector, volume-of-a-simplex, counting-and-volume]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4 절 Examples 의 2, 3, 4, p.92; 5.1 절 Example 5.1.2, p.82"
    checked: original
    note: "출처는 증명 없이 단체, 정육면체, 교차다포체의 격자점의 수와 생성함수를 적는다. 출처의 단체는 원점을 뺀 e_1, …, e_d 의 볼록 껍질이어서 차원이 d − 1 이고, 이 항목의 단체는 원점을 더한 d 차원의 것이다. 정육면체의 분자의 계수를 출처는 하강이 k − 1 개인 치환의 수로 적고, 이 항목은 h*_i 를 하강이 i 개인 치환의 수로 적는다. 출처는 p.82 에서 정육면체를 좌표가 −1 과 1 사이인 것으로 정하고 p.92 에 (n + 1)^d 을 적는다. 이 항목은 좌표가 0 과 1 사이인 정육면체에서 이 식을 증명한다."
  - ref: braun-unimodality-ehrhart
    loc: "2.2 절 Example 1, p.5; Example 3, p.5–6; Example 4 와 Example 5, p.6; Example 7, p.7"
    checked: original
    note: "출처는 표준 단체의 h*-다항식이 1, 교차다포체의 것이 (1 + z)^d 이고, 정육면체의 것이 하강의 수로 정한 오일러 다항식이라고 적는다. 정육면체에서는 단체 분할로 하는 증명이 있다고 다른 문헌을 가리킨다. (1)의 (ii)의 증명은 반열린 분해를 쓰므로 이 갈래에 든다. 확인 질문 '변의 길이가 2 인 정육면체' 는 Example 5 의 정육면체 [−1, 1]^n 에서 n = 3 인 것을 옮긴 것이다. 출처는 그 h*-다항식을 부호 있는 치환의 하강으로 적는다. (4)의 h*-벡터는 Example 7 의 1 + mz^k 에서 차원이 3 이고 k = 2 인 꼴이다."
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "2.3 절 Example 2.4 와 Remark 2.6, p.7; 4.3 절, p.25"
    checked: original
    note: "출처는 넷째 꼭짓점이 (1, q, q + 1) 인 리브의 사면체의 에르하르트 다항식과 h*-다항식 qx² + 1 을 적고, q = 12 이면 음의 계수가 나온다고 한다. r = q + 1 로 읽으면 (4)의 식과 같다. 이 항목의 넷째 꼭짓점 (1, 1, r) 은 Remark 2.6 의 족에 든다. p.25 는 [0, 1]^n 과 [0, 2]^n 의 h*-다항식을 오일러 다항식과 B 형 오일러 다항식이라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$d$는 자연수이고 $e_1, \dots, e_d$는 $\mathbb{R}^d$의 [[standard-basis|표준기저]]이다. $L_P$, $L_{P^\circ}$는 [[lattice-polytope-and-counting-function|격자 다포체와 세는 함수]]의 것이고, $\operatorname{ehr}_P$는 [[ehrhart-theorem|에르하르트의 정리]]의 다항함수, $h^*(P)$는 [[h-star-vector|h*-벡터]]이다. $C(n, k)$는 [[binomial-coefficient|이항계수]]이고 $\operatorname{conv}$는 볼록 껍질이다. 다음 다포체는 모두 격자 다포체이다.

1. (정육면체) $P = [0, 1]^d$는 [[polytope-face-examples|d차원 정육면체]]이다.
   - (i) $0$ 이상인 모든 정수 $n$에서 $L_P(n) = (n + 1)^d$이고, 모든 자연수 $n$에서 $L_{P^\circ}(n) = (n - 1)^d$이다.
   - (ii) $0 \le i \le d$이면 $h^*_i(P)$는 [[half-open-decomposition-examples|하강]]이 $i$개인 치환 $\sigma \in S_d$의 개수이다. 특히 $h^*(P)$는 $d = 1, 2, 3$일 때 차례로 $(1, 0)$, $(1, 1, 0)$, $(1, 4, 1, 0)$이다.
2. (표준 단체) $\Delta_d = \operatorname{conv}\{0, e_1, \dots, e_d\}$라 하자. $\Delta_d$는 모든 $k$에서 $x_k \ge 0$이고 $x_1 + \cdots + x_d \le 1$인 $x \in \mathbb{R}^d$ 전체의 집합이고 차원은 $d$이다. $0$ 이상인 모든 정수 $n$에서
   $$
   L_{\Delta_d}(n) = C(n + d,\ d)
   $$
   이고, 모든 자연수 $n$에서 $L_{\Delta_d^\circ}(n) = C(n - 1, d)$이다. $h^*(\Delta_d) = (1, 0, \dots, 0)$이다.
3. (교차다포체) $P = \operatorname{conv}\{e_1, -e_1, \dots, e_d, -e_d\}$라 하자. $0$ 이상인 모든 정수 $n$에서
   $$
   L_P(n) = \sum_{k=0}^{d} 2^k\,C(d, k)\,C(n, k)
   $$
   이고, $0 \le i \le d$이면 $h^*_i(P) = C(d, i)$이다.
4. (리브의 사면체) $r$이 자연수이고 $R_r = \operatorname{conv}\{0, e_1, e_2, (1, 1, r)\} \subseteq \mathbb{R}^3$가 [[reeve-tetrahedra|리브의 사면체]]이면 $h^*(R_r) = (1, 0, r - 1, 0)$이고, 모든 실수 $x$에서
   $$
   \operatorname{ehr}_{R_r}(x) = \frac{r}{6}x^3 + x^2 + \frac{12 - r}{6}x + 1
   $$
   이다. 따라서 $r \ge 13$이면 $\operatorname{ehr}_{R_r}$의 $t^1$의 계수는 음수이다.
:::

:::english
$d$ is a natural number and $e_1, \dots, e_d$ is the standard basis of $\mathbb{R}^d$. $L_P$, $L_{P^\circ}$ are those of the entry on lattice polytopes and the counting function, $\operatorname{ehr}_P$ is the polynomial function of Ehrhart's theorem and $h^*(P)$ is the h\*-vector. $C(n, k)$ is the binomial coefficient and $\operatorname{conv}$ is the convex hull. All of the following polytopes are lattice polytopes.

1. (Cube) $P = [0, 1]^d$ is the $d$-cube.
   - (i) $L_P(n) = (n + 1)^d$ for all integers $n$ at least $0$, and $L_{P^\circ}(n) = (n - 1)^d$ for all natural numbers $n$.
   - (ii) If $0 \le i \le d$, then $h^*_i(P)$ is the number of permutations $\sigma \in S_d$ with exactly $i$ descents. In particular, for $d = 1, 2, 3$ the vector $h^*(P)$ is $(1, 0)$, $(1, 1, 0)$, $(1, 4, 1, 0)$ respectively.
2. (Standard simplex) Let $\Delta_d = \operatorname{conv}\{0, e_1, \dots, e_d\}$. $\Delta_d$ is the set of all $x \in \mathbb{R}^d$ with $x_k \ge 0$ for all $k$ and $x_1 + \cdots + x_d \le 1$, and its dimension is $d$. For all integers $n$ at least $0$
   $$
   L_{\Delta_d}(n) = C(n + d,\ d),
   $$
   and $L_{\Delta_d^\circ}(n) = C(n - 1, d)$ for all natural numbers $n$. We have $h^*(\Delta_d) = (1, 0, \dots, 0)$.
3. (Cross-polytope) Let $P = \operatorname{conv}\{e_1, -e_1, \dots, e_d, -e_d\}$. For all integers $n$ at least $0$
   $$
   L_P(n) = \sum_{k=0}^{d} 2^k\,C(d, k)\,C(n, k),
   $$
   and $h^*_i(P) = C(d, i)$ if $0 \le i \le d$.
4. (Reeve tetrahedra) If $r$ is a natural number and $R_r = \operatorname{conv}\{0, e_1, e_2, (1, 1, r)\} \subseteq \mathbb{R}^3$ is the Reeve tetrahedron, then $h^*(R_r) = (1, 0, r - 1, 0)$, and for all real $x$
   $$
   \operatorname{ehr}_{R_r}(x) = \frac{r}{6}x^3 + x^2 + \frac{12 - r}{6}x + 1.
   $$
   Hence if $r \ge 13$, the coefficient of $t^1$ in $\operatorname{ehr}_{R_r}$ is negative.
:::

## 직관

네 예는 h\*-벡터를 구하는 네 가지 길을 보여 줍니다. 정육면체는 반열린 분해의 조각마다 평행육면체의 격자점이 하나씩 있으므로 그 높이만 세면 됩니다. 표준 단체는 격자점의 수가 곧 이항계수 $C(n + d, d)$ 하나입니다. 교차다포체는 생성함수를 곱으로 나눕니다. 리브의 사면체는 단체이므로 평행육면체 하나의 격자점을 직접 찾습니다.

정육면체의 식은 $(n + 1)^d$을 이항계수의 합으로 고쳐 쓴 것이기도 합니다. $d = 3$이면
$$
\begin{aligned}
(n + 1)^3 &= C(n + 3, 3) \\
&\quad + 4\,C(n + 2, 3) + C(n + 1, 3)
\end{aligned}
$$
이고, 계수 $1$, $4$, $1$은 세 수의 치환 여섯 개를 하강의 수로 나눈 것입니다.

에르하르트 다항식의 최고차계수는 양수이고 상수항은 $1$이지만, 그 사이의 계수는 음수일 수 있습니다. 리브의 사면체는 꼭짓점 말고는 격자점이 없으면서 부피는 얼마든지 큰 사면체입니다. $n = 1$에서의 값이 언제나 $4$인데 최고차계수 $\frac{r}{6}$이 커지므로, 나머지 계수 가운데 하나가 작아져야 합니다.

## 증명

:::idea
$L_P(n)$을 직접 세거나 h\*-벡터를 먼저 구한다. (3)의 h\*-벡터는 좌표의 절댓값의 합이 $m$인 격자점의 수의 생성함수가 좌표마다의 생성함수의 곱이라는 것에서 나온다.
:::

:::hint
(3)의 첫 식에서는 $0$이 아닌 좌표의 자리, 그 부호, 그 절댓값을 차례로 고릅니다. 합이 $n$ 이하인 자연수 $k$개의 열은 앞에서부터 더한 부분합으로 바꾸면 $\{1, \dots, n\}$의 부분집합이 됩니다.
:::

:::proof
네 다포체는 모두 유한 개의 격자점의 볼록 껍질이거나 정육면체이고, 정육면체의 극점은 좌표가 모두 $0$이나 $1$이다(반열린 분해의 예의 (1)). 따라서 모두 격자 다포체이다(격자 다포체와 세는 함수의 (1)의 (i)).

**(1)의 증명.** $n \ge 1$이면 $nP$는 모든 $k$에서 $0 \le x_k \le n$인 점 전체이므로, 그 격자점은 $\{1, \dots, d\}$에서 $\{0, 1, \dots, n\}$으로의 함수이고 $(n + 1)^d$개이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 3). $n = 0$이면 양쪽이 $1$이다. $nP$를 정하는 부등식 가운데 $nP$ 전체에서 등호인 것은 없으므로, [[relative-interior-of-a-polytope|상대 내부]]의 (1)에 의해 $\operatorname{relint}(nP)$는 모든 $k$에서 $0 < x_k < n$인 점 전체이고 그 격자점은 $(n - 1)^d$개이다.

$\omega$를 반열린 분해의 예의 (1)의 구별하는 무게, $q$를 (3)의 점이라 하자. 차원이 가장 높은 단체는 $\sigma \in S_d$([[symmetric-group|대칭군]])마다 하나씩인 $A_\sigma$이고, [[half-open-decomposition|반열린 분해]]의 $I_{A_\sigma}$는 하강 $k$에 대한 $u_{\sigma,k}$ 전체이다. 같은 항목의 (4)에 의해 $A_\sigma$의 반열린 평행육면체의 격자점은 하나이고 그 높이는 $\sigma$의 하강의 수이다. 에르하르트의 정리의 (3)에 의해 $h^*_i(P)$는 하강이 $i$개인 $\sigma$의 개수이다. $d \le 3$의 값은 반열린 분해의 예의 (5)이고, 하강은 $d - 1$개 이하이므로 $h^*_d(P) = 0$이다.

**(2)의 증명.** 합이 $1$이고 $0$ 이상인 실수 $\lambda_0, \dots, \lambda_d$로 만든 $\lambda_0 \cdot 0 + \lambda_1 e_1 + \cdots + \lambda_d e_d$의 $k$번째 좌표는 $\lambda_k$이고 $\lambda_0 = 1 - \lambda_1 - \cdots - \lambda_d$이다. 따라서 $\Delta_d$는 진술의 부등식으로 정해지는 집합이다. $k$번째 열이 $e_k - 0$인 행렬은 단위행렬이고 행렬식이 $1$이므로 [[volume-of-a-simplex|단체의 부피]]의 (2)에 의해 $\dim \Delta_d = d$이다.

$n \ge 1$이라 하자. $n\Delta_d$의 격자점은 합이 $n$ 이하인 $0$ 이상의 정수의 열 $x_1, \dots, x_d$이다. $x_{d+1} = n - x_1 - \cdots - x_d$를 붙이면 합이 $n$인 $0$ 이상의 정수의 길이 $d + 1$인 열과 일대일로 대응하므로, [[number-of-multisets|중복집합의 개수 (별과 막대)]]의 (1)에 의해 $C(n + d, d)$개이다. $n = 0$이면 $C(d, d) = 1$이다. $h_0 = 1$이고 나머지가 $0$인 수들이 에르하르트의 정리의 (2)의 등식을 만족하므로 유일성에 의해 $h^*(\Delta_d) = (1, 0, \dots, 0)$이다.

부등식 가운데 $n\Delta_d$ 전체에서 등호인 것은 없으므로 $\operatorname{relint}(n\Delta_d)$는 모든 $k$에서 $x_k > 0$이고 $x_1 + \cdots + x_d < n$인 점 전체이다. 그 격자점은 $x_k = y_k + 1$로 두면 $y_k \ge 0$이고 합이 $n - 1 - d$ 이하인 정수의 열과 일대일로 대응한다. $n - 1 \ge d$이면 앞의 문단과 같이 세어 $C(n - 1, d)$개이고, $n - 1 < d$이면 하나도 없고 $C(n - 1, d) = 0$이다.

**(3)의 증명.** 단체, 정육면체, 교차다포체의 면의 (3)에 의해 $P$는 $|x_1| + \cdots + |x_d| \le 1$인 점 전체이고 $\dim P = d$이다. 따라서 $n \ge 1$이면 $nP$의 격자점은 $|x_1| + \cdots + |x_d| \le n$인 $x \in \mathbb{Z}^d$이다. $n = 0$이면 이런 $x$는 원점 하나이고 $L_P(0) = 1$이므로, 이 말은 $n = 0$에서도 $L_P(n)$을 센다.

$0$이 아닌 좌표의 번호의 집합 $J$가 원소를 $k$개 갖는 $x$를 세자. $J$는 $C(d, k)$가지이다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)). $J$를 정하면 부호는 $2^k$가지이고, 절댓값은 합이 $n$ 이하인 자연수의 길이 $k$인 열 $s_1, \dots, s_k$이다. 이 열을 부분합의 집합 $\{s_1,\ s_1 + s_2,\ \dots,\ s_1 + \cdots + s_k\}$로 보내면 원소가 $k$개인 $\{1, \dots, n\}$의 부분집합과 일대일로 대응한다. 부분집합의 원소를 작은 것부터 늘어놓고 이웃한 것의 차를 만드는 것이 거꾸로 가는 길이다. 따라서 이런 열은 $C(n, k)$개이다. $k = 0$이면 셋 다 $1$이다. $0 \le k \le d$에서 더하면 첫 식이다.

$m \ge 0$이 정수일 때 $|x_1| + \cdots + |x_d| = m$인 $x \in \mathbb{Z}^d$의 개수를 $a_d(m)$이라 하고, 정수 계수의 [[formal-power-series|형식적 멱급수환]]에서 $f_d = \sum_{m \ge 0} a_d(m) X^m$으로 두자. $a_1(0) = 1$이고 $m \ge 1$이면 $a_1(m) = 2$이므로 $(1 - X) f_1 = 1 + X$이다. $1 - X$는 가역이므로([[invertible-formal-power-series|형식적 멱급수의 역원]]의 (3)) $f_1 = (1 + X)(1 - X)^{-1}$이다. $|x_{d+1}| = j$인 것끼리 나누어 세면 $a_{d+1}(m) = \sum_{j=0}^{m} a_d(m - j)\,a_1(j)$이고 이것은 $f_{d+1} = f_d f_1$이라는 것이다. 따라서 귀납법에 의해 $f_d = (1 + X)^d (1 - X)^{-d}$이다. $(1 - X)^{-1}$의 계수는 모두 $1$이므로 $f_d (1 - X)^{-1}$의 $n$차 계수는 $a_d(0) + \cdots + a_d(n) = L_P(n)$이다. 곧
$$
\begin{aligned}
&\sum_{n \ge 0} L_P(n) X^n \\
&\quad = (1 + X)^d (1 - X)^{-(d+1)}
\end{aligned}
$$
이다. h\*-벡터의 (2)에 의해 $(1 + X)^d = \sum_{i=0}^{d} h^*_i(P) X^i$이고, [[binomial-theorem|이항정리]]의 1에 의해 $h^*_i(P) = C(d, i)$이다.

**(4)의 증명.** $u = (1, 1, r)$로 두자. $k$번째 열이 차례로 $e_1$, $e_2$, $u$인 행렬의 행렬식은 $r \ne 0$이므로, 단체의 부피의 (2)와 [[polytope|다포체]]의 (3)의 (ii)에 의해 $R_r$은 [[geometric-simplex|기하적 단체]]이고 차원은 $3$이며 극점은 $0, e_1, e_2, u$이다. h\*-벡터의 (5)를 쓴다. $\Pi$의 점은 $0 \le \lambda, \alpha, \beta, \gamma < 1$인 실수로
$$
\begin{aligned}
&\lambda(0, 1) + \alpha(e_1, 1) + \beta(e_2, 1) + \gamma(u, 1) \\
&\quad = (\alpha + \gamma,\ \beta + \gamma,\ r\gamma,\\
&\qquad\ \lambda + \alpha + \beta + \gamma)
\end{aligned}
$$
로 쓰이는 점이다. 이것이 격자점이라 하자. $r\gamma$는 정수이고 $0 \le r\gamma < r$이므로 $\gamma = \frac{j}{r}$인 정수 $j$($0 \le j \le r - 1$)가 있다.

- $j = 0$이면 $\gamma = 0$이고 $\alpha$, $\beta$는 $0$ 이상 $1$ 미만인 정수이므로 $0$이다. 그러면 $\lambda$도 정수이므로 $0$이고 이 점은 원점이다. 높이는 $0$이다.
- $j \ge 1$이면 $0 < \gamma < 1$이고 $\alpha + \gamma$는 정수이며 $0 < \alpha + \gamma < 2$이므로 $\alpha = 1 - \gamma$이다. 마찬가지로 $\beta = 1 - \gamma$이다. 높이는 $\lambda + 2 - \gamma$이고 이것이 정수이며 $0 \le \lambda < 1$이므로 $\lambda = \gamma$이다. 높이는 $2$이다.

거꾸로 $1 \le j \le r - 1$마다 $\lambda = \gamma = \frac{j}{r}$, $\alpha = \beta = 1 - \frac{j}{r}$로 두면 격자점 $(1, 1, j, 2)$를 얻는다. 따라서 $\Pi$의 격자점은 높이가 $0$인 것이 하나, 높이가 $2$인 것이 $r - 1$개이고 $h^*(R_r) = (1, 0, r - 1, 0)$이다.

에르하르트의 정리의 (2)에 의해 $0$ 이상인 모든 정수 $n$에서 $L_{R_r}(n) = C(n + 3, 3) + (r - 1)\,C(n + 1, 3)$이다. $a \ge 0$이 정수이면 이항계수의 4와 2를 되풀이해 써서 $6\,C(a, 3) = a(a - 1)(a - 2)$를 얻는다. $a = 0$이면 양쪽이 $0$이다. 따라서
$$
\begin{aligned}
6L_{R_r}(n) &= (n + 3)(n + 2)(n + 1) \\
&\quad + (r - 1)(n + 1)n(n - 1) \\
&= (n^3 + 6n^2 + 11n + 6) \\
&\quad + (r - 1)(n^3 - n) \\
&= rn^3 + 6n^2 + (12 - r)n + 6
\end{aligned}
$$
이다. 진술의 오른쪽은 [[polynomial-function|다항함수]]이고 $0$ 이상인 모든 정수에서 $L_{R_r}$과 같으므로, 에르하르트의 정리의 (4)의 유일성에 의해 $\operatorname{ehr}_{R_r}$이다. $t^1$의 [[coefficients-of-polynomial-function|계수]]는 $\frac{12 - r}{6}$이고 $r \ge 13$이면 음수이다.
:::

## 예시와 반례

:::example[정팔면체]
$d = 3$인 교차다포체는 정팔면체이고 $h^* = (1, 3, 3, 1)$입니다. (3)의 첫 식은
$$
\begin{aligned}
L_P(n) &= 1 + 6n + 12\,C(n, 2) \\
&\quad + 8\,C(n, 3) \\
&= \frac{4}{3}n^3 + 2n^2 + \frac{8}{3}n + 1
\end{aligned}
$$
이고, $n = 1, 2$에서 $7$, $25$입니다. [[counting-and-volume|격자점의 개수와 부피]]의 (3)에 의해 부피는 $\tfrac{1 + 3 + 3 + 1}{6} = \tfrac{4}{3}$입니다.
:::

:::example[격자점을 하나도 더 얻지 못하는 큰 사면체]
$r = 13$이면 $\operatorname{ehr}_{R_{13}}(x) = \tfrac{13}{6}x^3 + x^2 - \tfrac{1}{6}x + 1$입니다. $n = 1, 2, 3$에서 $4$, $22$, $68$이고, 일차 계수가 음수여도 자연수 $n$에서의 값은 격자점의 수이므로 양수입니다. $r = 12$이면 일차 계수가 $0$이고, $r \le 11$이면 양수입니다.
:::

:::counterexample[h* 의 합이 같은 두 다포체]
$[0, 1]^3$의 h\*-벡터 $(1, 4, 1, 0)$과 $R_6$의 $(1, 0, 5, 0)$은 합이 모두 $6$이므로 두 다포체의 부피는 모두 $1$입니다. 그러나 격자점의 수는 $8$과 $4$입니다. 부피와 차원만으로는 에르하르트 다항식이 정해지지 않습니다.
:::

## 확인 질문

:::check[정사각형을 돌려 놓기]
$d = 2$일 때 (3)의 다항식을 구하고, 넓이와 경계의 격자점의 수를 읽어 보세요.

---

$L_P(n) = 1 + 4n + 4\,C(n, 2) = 2n^2 + 2n + 1$입니다. 최고차계수 $2$가 넓이이고, 경계의 격자점의 수는 일차 계수의 두 배인 $4$입니다. $P$는 꼭짓점이 $\pm e_1$, $\pm e_2$인 정사각형이고 한 변의 길이는 $\sqrt{2}$입니다.
:::

:::check[변의 길이가 2 인 정육면체]
$[0, 2]^3$의 에르하르트 다항식과 h\*-벡터의 합을 구해 보세요.

---

$[0, 2]^3 = 2[0, 1]^3$이므로 $n$에서의 값은 $(2n + 1)^3$입니다. 최고차계수가 $8$이므로 h\*-벡터의 합은 $3! \cdot 8 = 48$입니다. $h^*_1 = 27 - 4 = 23$이고, $n = 2$에서 $125 = C(5, 3) + 23\,C(4, 3) + h^*_2$이므로 $h^*_2 = 23$, 남은 $h^*_3$은 $1$입니다.
:::

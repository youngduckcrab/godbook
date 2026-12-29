---
title: 켤레함수와 받침함수의 예
title_en: Examples of Conjugates and Support Functions
aliases: [받침함수, 노름의 켤레함수, 엔트로피와 로그합의 켤레, support function, conjugate of a norm, conjugate of a quadratic, log-sum-exp and entropy]
kind: proposition
field: optimization
msc: ["90C25", "26B25", "52A41"]
level: undergrad
summary: 이차식, 노름, 지수함수, 로그, 거듭제곱, 지수의 합의 로그의 켤레함수를 구한다. 집합에서 값이 영인 함수의 켤레함수를 받침함수라 하고, 닫힌 볼록집합이 받침함수로 정해진다는 것과 켤레함수가 르장드르 변환을 넓힌 것임을 보인다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, upper-bound-and-supremum, finite-sum-of-reals, convex-conjugate, fenchel-moreau-theorem, epigraph-and-closed-convex-function, compact-metric-closed-and-bounded, convex-set, self-adjoint-map, positive-definite-matrix, invertible-matrix, matrix-game, natural-logarithm, exponential-function, laws-of-exponential-function, laws-of-logarithm, real-power, weighted-am-gm-inequality, cauchy-schwarz-inequality, continuity-of-maps-into-rn, minimizers-of-closed-convex-functions, interval, legendre-transform]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "7.1 Fenchel duality, Example 7.2 p.61"
    checked: original
    note: "Example 7.2 는 볼록집합의 지시함수의 켤레가 받침함수라는 것과, 노름의 켤레가 쌍대노름의 단위공의 지시함수라는 것, 그 거꾸로를 증명 없이 적는다. (3)과 (4)의 (i), (ii)가 이것에 해당한다. 지시함수는 집합 밖에서 값이 +∞ 인 함수이고, 이 항목은 대신 그 집합에서만 정의되고 값이 0 인 함수를 쓴다."
  - ref: chewi-lectures-on-optimization
    loc: "9 Fenchel duality, Example 9.2 p.67"
    checked: original
    note: "Example 9.2 는 양의 정부호 행렬의 이차식, 거듭제곱, 노름의 켤레를 적고 확인을 연습으로 남긴다. (1), (4), (5)의 (iii)에 해당한다."
  - ref: khademi-azarshab-duality-zoo
    loc: "2.3 Extended-real-valued functions and conjugacy p.4, Appendix B, Table B2 p.50, Table B3 과 표의 주 p.51"
    checked: original
    note: "p.4 는 받침함수의 정의이다. Table B2 는 여러 함수의 켤레를 증명 없이 모은 표이고, (1), (3)의 (ii), (4), (5), (6)의 식이 이 표에 있다. Table B3 의 주는 집합과 그 볼록 껍질의 폐포의 받침함수가 같다고 적는다. 반례 '받침함수가 구별하지 못하는 집합'은 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 위로 유계와 상한은 [[upper-bound-and-supremum|상한과 하한]]의 것이고 $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. $K^{\star}$와 $f^{\star}$는 [[convex-conjugate|켤레함수]]의 것이고, 닫힌 볼록함수는 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 것이다. $\mathbb{R}$ 위의 함수는 켤레함수에서처럼 $xe_1$과 $x$를 같은 것으로 보고 읽는다. $\ln$과 $\exp$는 [[natural-logarithm|자연로그]]와 [[exponential-function|지수함수]]의 것이다.

**이 항목의 약속.** $0\ln 0 = 0$으로 두고, 실수 $r > 0$에 대하여 $0^r = 0$으로 둔다. 뒤의 것은 [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식]]의 약속과 같고, 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

**받침함수.** $K \subseteq \mathbb{R}^n$이 공집합이 아닐 때, $K$에서 값이 $0$인 함수의 켤레함수를 $K$의 **받침함수**(support function)라 하고 $\sigma_K$로 쓴다. 곧 $\sigma_K$의 정의역은 $\{\langle z, x \rangle : x \in K\}$가 위로 유계인 $z \in \mathbb{R}^n$ 전체의 집합이고
$$
\sigma_K(z) = \sup\,\{\langle z, x \rangle : x \in K\}
$$
이다. $z = 0_{\mathbb{R}^n}$이 정의역에 들므로 받침함수는 언제나 있다. 값이 $0$이 아닌 점의 집합을 뜻하는 "함수의 받침"과는 다른 말이다.

다음이 성립한다.

1. (이차식) $A$가 [[positive-definite-matrix|양의 정부호]]인 $n \times n$ [[self-adjoint-map|대칭행렬]], $b \in \mathbb{R}^n$이고 $c$가 실수이며 $K = \mathbb{R}^n$, $f(x) = \tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + c$이면, $K^{\star} = \mathbb{R}^n$이고
   $$
   \begin{aligned}
   &f^{\star}(z) \\
   &\quad = \tfrac{1}{2}\langle A^{-1}(z - b), z - b \rangle - c
   \end{aligned}
   $$
   이다. 특히 $s$가 양수이면 $\tfrac{s}{2}\lVert x \rVert^2$의 켤레함수는 $\mathbb{R}^n$에서 $\tfrac{1}{2s}\lVert z \rVert^2$이다.
2. (켤레함수가 자기 자신인 함수) $K \subseteq \mathbb{R}^n$이 공집합이 아니고 $f : K \to \mathbb{R}$라 하자. $K^{\star} = K$이고 $f^{\star} = f$인 것은 정확히 $K = \mathbb{R}^n$이고 모든 $x$에서 $f(x) = \tfrac{1}{2}\lVert x \rVert^2$일 때이다.
3. (받침함수) $K \subseteq \mathbb{R}^n$이 공집합이 아니라 하자.
   - (i) $\sigma_K$는 닫힌 볼록함수이고 $\sigma_K(0_{\mathbb{R}^n}) = 0$이다. $z$가 $\sigma_K$의 정의역에 들고 $s > 0$이면 $sz$도 들고 $\sigma_K(sz) = s\sigma_K(z)$이다. $K$가 [[compact-metric-closed-and-bounded|유계]]이면 $\sigma_K$의 정의역은 $\mathbb{R}^n$이다.
   - (ii) $K$가 닫힌 [[convex-set|볼록집합]]이면 $\sigma_K$의 켤레함수는 $K$에서 값이 $0$인 함수이다. 또 $x \in \mathbb{R}^n$이 $K$에 드는 것은 정확히 $\sigma_K$의 정의역의 모든 $z$에서 $\langle z, x \rangle \le \sigma_K(z)$일 때이다.
   - (iii) $K$와 $D$가 공집합이 아닌 닫힌 볼록집합이고 $\sigma_K$와 $\sigma_D$가 정의역까지 같은 함수이면 $K = D$이다.
4. (노름과 가장 큰 좌표) $x \in \mathbb{R}^n$에 대하여 $\lVert x \rVert_1 = |x_1| + \cdots + |x_n|$으로 쓴다. 아래의 받침함수의 정의역은 모두 $\mathbb{R}^n$이다.
   - (i) $C = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$이면 $\sigma_C(z) = \lVert z \rVert$이다. 따라서 $\mathbb{R}^n$에서 $\lVert x \rVert$의 켤레함수는 $C$에서 값이 $0$인 함수이다.
   - (ii) $C = \{x \in \mathbb{R}^n : \text{모든 } i \text{에서 } |x_i| \le 1\}$이면 $\sigma_C(z) = \lVert z \rVert_1$이다. 따라서 $\mathbb{R}^n$에서 $\lVert x \rVert_1$의 켤레함수는 $C$에서 값이 $0$인 함수이다.
   - (iii) $\operatorname{Mix}_n = \{x \in \mathbb{R}^n : x_1, \dots, x_n \ge 0,\ x_1 + \cdots + x_n = 1\}$([[matrix-game|행렬 게임]])의 받침함수는 $\max\{z_1, \dots, z_n\}$이다. 따라서 $\mathbb{R}^n$에서 $\max\{x_1, \dots, x_n\}$의 켤레함수는 $\operatorname{Mix}_n$에서 값이 $0$인 함수이다.
5. (한 변수의 함수)
   - (i) $\mathbb{R}$에서 $\exp(x)$의 켤레함수는 $\{z : z \ge 0\}$에서 $z\ln z - z$이다. $z = 0$에서의 값은 $0$이다.
   - (ii) $\mathbb{R}_{>0}$에서 $-\ln x$의 켤레함수는 $\{z : z < 0\}$에서 $-1 - \ln(-z)$이다.
   - (iii) $r$와 $s$가 $1$보다 큰 실수이고 $r^{-1} + s^{-1} = 1$이면, $\mathbb{R}$에서 $r^{-1}|x|^r$의 켤레함수는 $\mathbb{R}$에서 $s^{-1}|z|^s$이다.
6. (지수의 합의 로그와 엔트로피) $\mathbb{R}^n$에서 $L(x) = \ln\bigl(\exp(x_1) + \cdots + \exp(x_n)\bigr)$이고 $\operatorname{Mix}_n$에서 $h(z) = \sum_{i=1}^{n} z_i\ln z_i$라 하자.
   - (i) $L$의 켤레함수는 $h : \operatorname{Mix}_n \to \mathbb{R}$이다.
   - (ii) $h$의 켤레함수는 $L : \mathbb{R}^n \to \mathbb{R}$이다.
7. (르장드르 변환과의 관계) $K$가 공집합이 아니고 최댓값도 최솟값도 갖지 않는 [[interval|구간]]이고 $f : K \to \mathbb{R}$가 [[legendre-transform|르장드르 변환]]의 가정을 만족한다고 하자. 그 항목에서처럼 $f'$의 상을 $K^*$, $f$의 르장드르 변환을 $f^* : K^* \to \mathbb{R}$로 쓴다. 위 첨자 $*$와 $\star$는 다른 기호이다.
   - (i) $K^* \subseteq K^{\star}$이고 모든 $z \in K^*$에서 $f^{\star}(z) = f^*(z)$이다. $K^*$는 $\{zx - f(x) : x \in K\}$가 최댓값을 갖는 $z$ 전체의 집합이다.
   - (ii) $\mathbb{R}$에서 $f(x) = \sqrt{1 + x^2}$이면 $K^* = (-1, 1)$이고 $K^{\star} = [-1, 1]$이며 $f^{\star}(1) = f^{\star}(-1) = 0$이다.
   - (iii) $(0, 1)$에서 $f(x) = x^2$이면 $K^* = (0, 2)$이고 $K^{\star} = \mathbb{R}$이다. $z \le 0$이면 $f^{\star}(z) = 0$이고 $z \ge 2$이면 $f^{\star}(z) = z - 1$이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. Boundedness above, suprema, finite sums, $K^{\star}$ and $f^{\star}$, and closed convex functions are those defined earlier. Functions on $\mathbb{R}$ are read, as in the entry on conjugates, by identifying $xe_1$ with $x$. The functions $\ln$ and $\exp$ are the natural logarithm and the exponential function.

**Conventions of this entry.** We put $0\ln 0 = 0$, and $0^r = 0$ for real $r > 0$. The latter agrees with the convention in the entry on the weighted AM–GM inequality, and real powers of positive numbers are those defined earlier.

**Support function.** For a nonempty $K \subseteq \mathbb{R}^n$, the conjugate of the function with value $0$ on $K$ is called the **support function** of $K$ and written $\sigma_K$. That is, the domain of $\sigma_K$ is the set of all $z \in \mathbb{R}^n$ for which $\{\langle z, x \rangle : x \in K\}$ is bounded above, and
$$
\sigma_K(z) = \sup\,\{\langle z, x \rangle : x \in K\} .
$$
Since $z = 0_{\mathbb{R}^n}$ lies in the domain, the support function always exists. This is a different notion from the "support of a function", the set of points where the value is not $0$.

The following hold.

1. (Quadratics) Let $A$ be a positive definite symmetric $n \times n$ matrix, $b \in \mathbb{R}^n$, $c$ real, $K = \mathbb{R}^n$ and $f(x) = \tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + c$. Then $K^{\star} = \mathbb{R}^n$ and
   $$
   \begin{aligned}
   &f^{\star}(z) \\
   &\quad = \tfrac{1}{2}\langle A^{-1}(z - b), z - b \rangle - c .
   \end{aligned}
   $$
   In particular, for $s$ positive, the conjugate of $\tfrac{s}{2}\lVert x \rVert^2$ is $\tfrac{1}{2s}\lVert z \rVert^2$ on $\mathbb{R}^n$.
2. (Functions equal to their own conjugate) Let $K \subseteq \mathbb{R}^n$ be nonempty and $f : K \to \mathbb{R}$. Then $K^{\star} = K$ and $f^{\star} = f$ if and only if $K = \mathbb{R}^n$ and $f(x) = \tfrac{1}{2}\lVert x \rVert^2$ for all $x$.
3. (Support functions) Let $K \subseteq \mathbb{R}^n$ be nonempty.
   - (i) $\sigma_K$ is a closed convex function and $\sigma_K(0_{\mathbb{R}^n}) = 0$. If $z$ is in the domain of $\sigma_K$ and $s > 0$, then so is $sz$, and $\sigma_K(sz) = s\sigma_K(z)$. If $K$ is bounded, the domain of $\sigma_K$ is $\mathbb{R}^n$.
   - (ii) If $K$ is a closed convex set, the conjugate of $\sigma_K$ is the function with value $0$ on $K$. Moreover, $x \in \mathbb{R}^n$ lies in $K$ if and only if $\langle z, x \rangle \le \sigma_K(z)$ for all $z$ in the domain of $\sigma_K$.
   - (iii) If $K$ and $D$ are nonempty closed convex sets and $\sigma_K$ and $\sigma_D$ are the same function, domains included, then $K = D$.
4. (Norms and the largest coordinate) For $x \in \mathbb{R}^n$ write $\lVert x \rVert_1 = |x_1| + \cdots + |x_n|$. All support functions below have domain $\mathbb{R}^n$.
   - (i) If $C = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$, then $\sigma_C(z) = \lVert z \rVert$. Hence the conjugate of $\lVert x \rVert$ on $\mathbb{R}^n$ is the function with value $0$ on $C$.
   - (ii) If $C = \{x \in \mathbb{R}^n : |x_i| \le 1 \text{ for all } i\}$, then $\sigma_C(z) = \lVert z \rVert_1$. Hence the conjugate of $\lVert x \rVert_1$ on $\mathbb{R}^n$ is the function with value $0$ on $C$.
   - (iii) The support function of $\operatorname{Mix}_n = \{x \in \mathbb{R}^n : x_1, \dots, x_n \ge 0,\ x_1 + \cdots + x_n = 1\}$ (see the entry on matrix games) is $\max\{z_1, \dots, z_n\}$. Hence the conjugate of $\max\{x_1, \dots, x_n\}$ on $\mathbb{R}^n$ is the function with value $0$ on $\operatorname{Mix}_n$.
5. (Functions of one variable)
   - (i) The conjugate of $\exp(x)$ on $\mathbb{R}$ is $z\ln z - z$ on $\{z : z \ge 0\}$. Its value at $z = 0$ is $0$.
   - (ii) The conjugate of $-\ln x$ on $\mathbb{R}_{>0}$ is $-1 - \ln(-z)$ on $\{z : z < 0\}$.
   - (iii) If $r$ and $s$ are real numbers greater than $1$ with $r^{-1} + s^{-1} = 1$, the conjugate of $r^{-1}|x|^r$ on $\mathbb{R}$ is $s^{-1}|z|^s$ on $\mathbb{R}$.
6. (Logarithm of a sum of exponentials, and entropy) Let $L(x) = \ln\bigl(\exp(x_1) + \cdots + \exp(x_n)\bigr)$ on $\mathbb{R}^n$ and $h(z) = \sum_{i=1}^{n} z_i\ln z_i$ on $\operatorname{Mix}_n$.
   - (i) The conjugate of $L$ is $h : \operatorname{Mix}_n \to \mathbb{R}$.
   - (ii) The conjugate of $h$ is $L : \mathbb{R}^n \to \mathbb{R}$.
7. (Relation to the Legendre transform) Let $K$ be a nonempty interval with neither a maximum nor a minimum, and let $f : K \to \mathbb{R}$ satisfy the assumptions of the entry on the Legendre transform. As there, write $K^*$ for the image of $f'$ and $f^* : K^* \to \mathbb{R}$ for the Legendre transform of $f$. The superscripts $*$ and $\star$ are different symbols.
   - (i) $K^* \subseteq K^{\star}$ and $f^{\star}(z) = f^*(z)$ for all $z \in K^*$. The set $K^*$ consists of all $z$ for which $\{zx - f(x) : x \in K\}$ has a maximum.
   - (ii) If $f(x) = \sqrt{1 + x^2}$ on $\mathbb{R}$, then $K^* = (-1, 1)$, $K^{\star} = [-1, 1]$ and $f^{\star}(1) = f^{\star}(-1) = 0$.
   - (iii) If $f(x) = x^2$ on $(0, 1)$, then $K^* = (0, 2)$ and $K^{\star} = \mathbb{R}$. If $z \le 0$ then $f^{\star}(z) = 0$, and if $z \ge 2$ then $f^{\star}(z) = z - 1$.
:::

## 직관

켤레함수를 구하는 일은 $z$를 정해 놓고 $\langle z, x \rangle - f(x)$를 가장 크게 하는 문제입니다. (1)에서는 제곱을 완성하면 되고, (5)와 (6)에서는 지수함수와 로그의 부등식이 상한을 막아 줍니다. 부등식의 등호가 언제 성립하는지를 알면 상한에 닿는지도 알 수 있습니다.

받침함수는 집합을 바깥에서 재는 자입니다. 단위벡터 $z$의 방향으로 평평한 벽을 멀리서 밀어 오다가 집합에 닿는 자리의 위치가 $\sigma_K(z)$입니다. 모든 방향에서 벽의 위치를 알면 벽들이 둘러싼 모양을 알 수 있습니다. 집합이 닫힌 볼록집합이면 그 모양이 원래 집합이고, 그것이 (3)입니다. 움푹 팬 자리는 어떤 방향의 벽도 닿지 않으므로 받침함수에 나타나지 않습니다.

(4)를 보면 노름과 집합이 짝을 이룹니다. 공의 받침함수가 노름이고, 정육면체의 받침함수가 절댓값의 합입니다. 노름의 켤레함수가 값이 $0$인 함수라는 것은, 기울기가 작은 판은 원점에서 노름의 그래프에 닿고 기울기가 큰 판은 노름의 그래프 아래에 놓을 수 없다는 뜻입니다.

(6)의 $-h(z)$는 확률이 $z_1, \dots, z_n$일 때의 불확실한 정도를 재는 양이고 엔트로피라 부릅니다. 가장 큰 좌표를 고르는 함수의 켤레함수는 $\operatorname{Mix}_n$에서 $0$이고, 이것을 $h$로 바꾸면 최댓값이 $L$로 부드러워집니다. (7)은 켤레함수가 르장드르 변환을 넓힌 것임을 말합니다. 르장드르 변환은 상한에 닿는 기울기만 다루고, 켤레함수는 닿지 않는 기울기도 다룹니다.

## 증명

:::idea
$z$마다 $\langle z, x \rangle - f(x)$를 위에서 막는 부등식과, 그 막는 값에 닿거나 한없이 다가가는 $x$를 찾는다. 받침함수의 켤레는 펜셸–모로 정리로 얻는다. (6)에서는 가중 산술–기하 평균 부등식이 두 켤레를 한꺼번에 준다.
:::

:::hint
(2)에서는 펜셸 부등식에 $z = x$를 넣어 본다. $f$가 $\tfrac{1}{2}\lVert x \rVert^2$보다 작지 않다는 것이 나온다. 켤레를 취하면 부등식이 뒤집힌다.
:::

:::hint
(6)에서는 $z_i > 0$인 $i$에 대하여 수 $\exp(x_i)z_i^{-1}$을 가중치 $z_i$로 평균한다.
:::

:::proof
**(1).** $A$는 가역이다(양의 정부호의 (6)의 (i)). $q = z - b$, $p = A^{-1}q$로 두자. $A$가 대칭행렬이므로 $\langle q, x \rangle = \langle Ap, x \rangle = \langle Ax, p \rangle$이고, 따라서
$$
\begin{aligned}
&\langle z, x \rangle - f(x) \\
&\quad = \langle q, x \rangle - \tfrac{1}{2}\langle Ax, x \rangle - c \\
&\quad = \tfrac{1}{2}\langle Ap, p \rangle - c \\
&\qquad - \tfrac{1}{2}\langle A(x - p), x - p \rangle
\end{aligned}
$$
이다. 마지막 항은 $x = p$에서 $0$이고 그 밖에서는 음수이므로 최댓값은 $\tfrac{1}{2}\langle Ap, p \rangle - c = \tfrac{1}{2}\langle q, A^{-1}q \rangle - c$이다. $A = sI_n$, $b = 0_{\mathbb{R}^n}$, $c = 0$이면 $A^{-1} = s^{-1}I_n$이다.

**(2).** $g(x) = \tfrac{1}{2}\lVert x \rVert^2$으로 $g : \mathbb{R}^n \to \mathbb{R}$를 정하자. (1)에 의해 $g$의 켤레함수는 $g$이다. 거꾸로 $K^{\star} = K$이고 $f^{\star} = f$라 하자. $x \in K$이면 펜셸 부등식(켤레함수의 (3))에 $z = x$를 넣어 $\lVert x \rVert^2 \le f(x) + f^{\star}(x) = 2f(x)$, 곧 $g(x) \le f(x)$를 얻는다. $K \subseteq \mathbb{R}^n$이므로 켤레함수의 (4)에 의해 $g$의 켤레함수의 정의역 $\mathbb{R}^n$은 $K^{\star} = K$의 부분집합이고, $\mathbb{R}^n$에서 $f = f^{\star} \le g$이다. 따라서 $K = \mathbb{R}^n$이고 $f = g$이다.

**(3).** (i) 닫힌 볼록함수라는 것은 켤레함수의 (2)이고, $\{\langle 0_{\mathbb{R}^n}, x \rangle : x \in K\} = \{0\}$이다. $K$에서 값이 $0$인 함수를 $s$배해도 같은 함수이므로 켤레함수의 (5)의 (ii)에서 $s$배에 관한 주장이 나온다. $K$가 유계이고 모든 $x \in K$에서 $\lVert x \rVert \le R$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\langle z, x \rangle \le R\lVert z \rVert$이다.

(ii) $K$에서 값이 $0$인 함수는 상수함수여서 볼록이고 연속이므로 닫힌 볼록함수의 (4)의 (i)에 의해 닫힌 볼록함수이다. [[fenchel-moreau-theorem|펜셸–모로 정리]]의 (2)의 (i)에 의해 $\sigma_K$의 켤레함수는 그 함수이다. $x \in K$이면 $\sigma_K$의 정의에 의해 $\langle z, x \rangle \le \sigma_K(z)$이다. 거꾸로 정의역의 모든 $z$에서 $\langle z, x \rangle - \sigma_K(z) \le 0$이면 $x$는 $\sigma_K$의 켤레함수의 정의역, 곧 $K$에 든다.

(iii) 두 집합은 (ii)에 의해 같은 함수의 켤레함수의 정의역이다.

**(4).** 세 집합은 공집합이 아니고 유계이다. 앞의 둘은 연속함수 $\lVert x \rVert$, $|x_i|$([[continuity-of-maps-into-rn|ℝⁿ 으로 가는 사상의 연속]]의 (4)의 (i))의 값이 $1$ 이하인 점의 집합이거나 그런 집합들의 교집합이므로 닫혀 있고, [[convex-set|볼록집합]]의 정의에 넣어 보면 삼각부등식에 의해 볼록이다. $\operatorname{Mix}_n$은 행렬 게임의 (1)의 (ii)에 의해 콤팩트 볼록집합이므로 닫힌집합이다. 따라서 켤레함수에 관한 주장은 받침함수의 식과 (3)의 (ii)에서 나온다. 받침함수의 식은 다음과 같다.

- (i) $\lVert x \rVert \le 1$이면 $\langle z, x \rangle \le \lVert z \rVert$이다. 등호는 $z \ne 0_{\mathbb{R}^n}$이면 $x = \lVert z \rVert^{-1}z$에서, $z = 0_{\mathbb{R}^n}$이면 모든 $x$에서 성립한다.
- (ii) $z_ix_i \le |z_i|$를 모두 더하면 $\langle z, x \rangle \le \lVert z \rVert_1$이다. 등호는 $z_i \ge 0$이면 $x_i = 1$, $z_i < 0$이면 $x_i = -1$인 $x$에서 성립한다.
- (iii) $M = \max\{z_1, \dots, z_n\}$이면 $\langle z, x \rangle \le Mx_1 + \cdots + Mx_n = M$이다. 등호는 $z_k = M$인 $k$에 대한 $x = e_k$에서 성립한다.

**(5).** (i) $z > 0$이면 [[laws-of-exponential-function|지수함수의 성질]]의 (4)에 의해
$$
\begin{aligned}
\exp(x) &= z\exp(x - \ln z) \\
&\ge z(1 + x - \ln z)
\end{aligned}
$$
이므로 $zx - \exp(x) \le z\ln z - z$이고 등호는 $x = \ln z$에서 성립한다. $z = 0$이면 $\exp$의 값의 집합의 하한이 $0$이므로(지수함수의 (4)) $-\exp(x)$의 상한은 $0$이다. $z < 0$이면 $x \le 0$에서 $zx - \exp(x) \ge zx - 1$이고, 이것은 위로 유계가 아니다.

(ii) $z < 0$이면 자연로그의 (6)에 의해 $\ln(-zx) \le -zx - 1$이므로 $zx + \ln x \le -1 - \ln(-z)$이고, 등호는 $x = -z^{-1}$에서 성립한다. $z \ge 0$이면 $zx + \ln x \ge \ln x$이고 $\ln$은 위로 유계가 아니다([[laws-of-logarithm|로그의 성질]]의 (5)).

(iii) 영 부등식(가중 산술–기하 평균 부등식의 (3))에 의해 $zx \le |z||x| \le r^{-1}|x|^r + s^{-1}|z|^s$이다. $z = 0$이면 $x = 0$에서 등호가 성립한다. $z \ne 0$이면 $x$를 $z$와 부호가 같고 $|x| = |z|^{s/r}$인 실수로 잡는다. 양수의 실수 거듭제곱의 (4)의 (iii)에 의해 $|x|^r = |z|^s$이므로 두 부등식이 모두 등호이다. 따라서 $zx - r^{-1}|x|^r$의 최댓값은 $s^{-1}|z|^s$이다.

**(6).** 먼저 모든 $x \in \mathbb{R}^n$과 $z \in \operatorname{Mix}_n$에서
$$
\langle z, x \rangle \le L(x) + h(z)
$$
임을 보인다. $z_i > 0$인 $i$ 전체의 집합을 $J$라 하자. $J \ne \emptyset$이고 $J$에 대한 $z_i$의 합은 $1$이다. $i \in J$에 대한 양수 $\exp(x_i)z_i^{-1}$에 가중치 $z_i$로 가중 산술–기하 평균 부등식의 (1)을 쓰고 로그를 취하면
$$
\begin{aligned}
&\sum_{i \in J} z_i(x_i - \ln z_i) \\
&\quad \le \ln\Bigl(\sum_{i \in J}\exp(x_i)\Bigr) \\
&\quad \le L(x)
\end{aligned}
$$
이다. $i \notin J$이면 $z_ix_i = 0$이고 $z_i\ln z_i = 0$이므로 왼쪽은 $\langle z, x \rangle - h(z)$이다.

(ii) $x \in \mathbb{R}^n$이라 하자. 위 부등식에서 $\{\langle z, x \rangle - h(z) : z \in \operatorname{Mix}_n\}$은 $L(x)$를 상계로 갖는다. $z_i = \exp(x_i - L(x))$로 두면 $z \in \operatorname{Mix}_n$이고 $\ln z_i = x_i - L(x)$이므로 $\langle z, x \rangle - h(z) = L(x)$이다. 따라서 $L(x)$는 최댓값이다.

(i) $z \in \operatorname{Mix}_n$이면 위 부등식에 의해 $z$는 $L$의 켤레함수의 정의역에 들고 켤레함수의 값은 $h(z)$ 이하이다. 실수 $t > 0$에 대하여 $i \in J$이면 $x_i = \ln z_i$, $i \notin J$이면 $x_i = -t$로 두자. 자연로그의 (6)에 의해 $L(x) \le \ln(1 + n\exp(-t)) \le n\exp(-t)$이므로
$$
\langle z, x \rangle - L(x) \ge h(z) - n\exp(-t)
$$
이다. $\exp(-t)$는 $t$를 크게 하면 얼마든지 작아지므로 켤레함수의 값은 $h(z)$이다.

$z \notin \operatorname{Mix}_n$이라 하자. $z_k < 0$인 $k$가 있으면 $t > 0$에 대하여 $x = -te_k$로 둔다. $L(x) \le \ln n$이므로 $\langle z, x \rangle - L(x) \ge -tz_k - \ln n$이고, 이것은 위로 유계가 아니다. 모든 $z_i \ge 0$이면 $d = z_1 + \cdots + z_n - 1$은 $0$이 아니다. 실수 $t$에 대하여 모든 좌표가 $t$인 $x$를 잡으면 $L(x) = t + \ln n$이고 $\langle z, x \rangle - L(x) = td - \ln n$이므로 역시 위로 유계가 아니다.

**(7).** (i) 르장드르 변환의 (5)에 의해, $zx - f(x)$($x \in K$)의 값의 집합은 $z \in K^*$이면 최댓값 $f^*(z)$를 갖고 $z \notin K^*$이면 최댓값을 갖지 않는다. 최댓값은 상한이다.

(ii) $K^* = (-1, 1)$은 르장드르 변환의 (6)이고, (i)에 의해 $(-1, 1) \subseteq K^{\star}$이다. $\sqrt{1 + x^2} \le 1 + |x|$이므로, $|z| > 1$이고 $x$가 $z$와 부호가 같으면 $zx - f(x) \ge (|z| - 1)|x| - 1$이고 이것은 위로 유계가 아니다. $z = 1$이면
$$
\begin{aligned}
&x - \sqrt{1 + x^2} < 0, \\
&x - \sqrt{1 + x^2} \\
&\quad = -\bigl(x + \sqrt{1 + x^2}\bigr)^{-1} \\
&\quad \ge -x^{-1} \quad (x > 0)
\end{aligned}
$$
이므로 상한은 $0$이다. $z = -1$이면 $x$를 $-x$로 바꾼 같은 집합이다.

(iii) $f'(x) = 2x$이므로 $K^* = (0, 2)$이다. $K$가 유계이고 $f$의 값이 $0$과 $1$ 사이이므로 $K^{\star} = \mathbb{R}$이다. $z \le 0$이면 $zx - x^2 < 0$이고 $x$가 $0$에 가까우면 이 값도 $0$에 얼마든지 가깝다. $z \ge 2$이면
$$
\begin{aligned}
&(z - 1) - (zx - x^2) \\
&\quad = (1 - x)(z - 1 - x) > 0
\end{aligned}
$$
이고 $x$가 $1$에 가까우면 이 차는 얼마든지 작다.
:::

## 예시와 반례

:::example[반지름과 중심이 있는 공]
$p \in \mathbb{R}^n$이고 $r > 0$이며 $K = \{x : \lVert x - p \rVert \le r\}$이라 합시다. $x = p + ry$($\lVert y \rVert \le 1$)로 쓰면 $\langle z, x \rangle = \langle z, p \rangle + r\langle z, y \rangle$이므로 (4)의 (i)에 의해 $\sigma_K(z) = \langle z, p \rangle + r\lVert z \rVert$입니다. 중심은 일차식으로, 반지름은 노름의 계수로 나타납니다. $r$를 $0$으로 줄이면 한 점 $\{p\}$의 받침함수 $\langle z, p \rangle$가 됩니다.
:::

:::example[반직선과 부분공간의 받침함수]
$K = \{x \in \mathbb{R} : x \ge 0\}$이면 $\{zx : x \ge 0\}$은 $z \le 0$일 때만 위로 유계이고 상한은 $0$입니다. 그래서 $\sigma_K$는 $\{z : z \le 0\}$에서 값이 $0$인 함수입니다. $\mathbb{R}^2$에서 $K = \{x : x_2 = 0\}$이면 $\sigma_K$는 $\{z : z_1 = 0\}$에서 값이 $0$인 함수입니다. 유계가 아닌 집합에서는 정의역이 $\mathbb{R}^n$보다 작을 수 있고, 어느 방향으로 집합이 끝없이 뻗는지를 정의역이 말해 줍니다.
:::

:::counterexample[받침함수가 구별하지 못하는 집합]
$\mathbb{R}$에서 $[-1, 1]$, 열린구간 $(-1, 1)$, 두 점 $\{-1, 1\}$의 받침함수는 모두 $|z|$입니다. 뒤의 두 집합은 각각 닫힌집합이 아니고 볼록이 아닙니다. (3)의 (iii)에서 닫힌집합이라는 가정도 볼록이라는 가정도 뺄 수 없습니다.
:::

## 확인 질문

:::check[노름의 제곱과 노름]
$\mathbb{R}^n$에서 $\tfrac{1}{2}\lVert x \rVert^2$의 켤레함수의 정의역은 $\mathbb{R}^n$인데 $\lVert x \rVert$의 켤레함수의 정의역은 왜 유계입니까?

---

$\lVert x \rVert$는 $x$의 크기에 비례해서만 커지기 때문입니다. $\lVert z \rVert > 1$이고 $x = tz$이면 $\langle z, x \rangle - \lVert x \rVert = t\lVert z \rVert(\lVert z \rVert - 1)$이 $t$와 함께 끝없이 커집니다. $\tfrac{1}{2}\lVert x \rVert^2$은 모든 일차식보다 빨리 커지므로 어떤 $z$에서도 상한이 있습니다.
:::

:::check[세 좌표의 엔트로피]
$n = 3$일 때 (6)의 $h$를 $z = (\tfrac{1}{2}, \tfrac{1}{2}, 0)$에서 계산하십시오. $\langle z, x \rangle - L(x)$가 이 값과 같은 $x$가 있습니까?

---

$h(z) = 2 \cdot \tfrac{1}{2}\ln\tfrac{1}{2} + 0 = -\ln 2$입니다. 이 값과 같은 $x$는 없습니다. $\langle z, x \rangle - h(z) \le \ln\bigl(\exp(x_1) + \exp(x_2)\bigr)$이고 오른쪽은 $L(x)$보다 작기 때문입니다. $x_1 = x_2 = -\ln 2$로 두고 $x_3$을 한없이 작게 하면 $-\ln 2$에 다가갑니다.
:::

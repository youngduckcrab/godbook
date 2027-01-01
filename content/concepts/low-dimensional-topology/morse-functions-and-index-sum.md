---
title: 모스 함수의 임계점과 지표의 합
title_en: "Critical Points of Morse Functions and the Index Sum"
aliases: ["모스 함수로 셈하는 지표합", "임계점의 교대합", "alternating sum of critical points", "counting critical points"]
kind: theorem
field: low-dimensional-topology
msc: ["57R70", "57R25"]
level: undergrad
summary: "콤팩트 다양체 위의 모스 함수의 임계점을 모스 지수의 홀짝에 따라 부호를 붙여 세면, 어떤 모스 함수로 세어도 다양체의 지표합이 나온다. 접그래디언트의 비퇴화 영점의 지표가 모스 지수로 정해지기 때문이다. 임계점의 개수의 아래쪽 한계와 곡면에서 극소, 안장, 극대의 개수의 관계가 따라 나온다."
requires: [nondegenerate-critical-point, morse-functions-exist, tangent-vector-field-on-a-manifold, poincare-hopf-theorem, local-parametrization-of-a-manifold, hessian-matrix, sum-over-a-finite-set, compact-space, positive-definite-matrix, determinant-of-product, extreme-value-theorem-for-compact-spaces, derivative-of-a-map-between-manifolds, index-sums-of-manifolds]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§14.1, p. 237; Corollary 14.1, p. 238; Definition 5.33 뒤의 문단, p. 118"
    checked: original
    note: "출처는 모스 함수의 적응 그래디언트장(§9.1)의 영점이 비퇴화이고 모스 지수가 q 인 임계점에서 부호가 (−1)^q 이라는 것에서 오일러–푸앵카레 특성수가 그 합과 같다고 하며, 확인은 모스 좌표로 하면 쉽다고 적는다. 이 항목은 ℝᴺ 의 내적으로 정한 접그래디언트를 쓰고, 모스 보조정리 없이 매개화로 옮긴 식을 미분해 (1)을 보인다. (5)의 홀수 차원의 논법은 Corollary 14.1 의 1 − f 를 −f 로 바꾼 것이다. 출처의 χ 자리에 이 항목은 지표합 I(M)을 쓴다. 모스 함수에 지수가 0 인 최소점과 지수가 m 인 최대점이 있다는 p. 118 의 말은 (3)의 (ii)와 같다."
  - ref: allcock-shivkumar-differential-topology
    loc: "p. 36 의 여백 메모"
    checked: original
    note: "음의 그래디언트 흐름의 레프셰츠 수로 'the alternating sum of the critical points of a Morse function' 이 오일러 지표라는 것을 얻는 논법을 말로 적은 메모이다. 계산은 싣지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-30
---

:::statement
비퇴화 임계점, 모스 지수, 모스 함수는 [[nondegenerate-critical-point|비퇴화 임계점과 모스 지수]], 접그래디언트 $\operatorname{grad}_M f$는 [[morse-functions-exist|모스 함수는 많다]], 접벡터장의 영점과 비퇴화 영점, 지표 $\operatorname{ind}_p$, 옮긴 벡터장은 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]], 지표합 $I(M)$은 [[poincare-hopf-theorem|지표의 합은 벡터장에 따르지 않는다]]의 것이다. 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], $\operatorname{Hess}$는 [[hessian-matrix|헤세 행렬]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 공집합 위의 합은 $0$이다. $N$은 자연수, $m$은 $0$ 이상인 정수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이고 $f : M \to \mathbb{R}$는 매끄럽다. 다음이 성립한다.

1. (임계점과 접그래디언트의 영점) $M$이 콤팩트일 필요는 없다. $p$가 $f$의 임계점이라 하자. 곧 $p$는 $\operatorname{grad}_M f$의 영점이다.
   - (i) $m \ge 1$이고 $\psi : U \to \mathbb{R}^N$이 $M$의 $m$차원 국소 매개화이며 $\psi(u) = p$라 하자. $H = \operatorname{Hess}(f \circ \psi)(u)$로, $(i, j)$ 성분이 $\langle \partial_i\psi(u), \partial_j\psi(u) \rangle$인 행렬을 $G$로, $\operatorname{grad}_M f$를 $\psi$로 옮긴 벡터장을 $c : U \to \mathbb{R}^m$으로 쓰면, $\det G > 0$이고
     $$
     [Dc(u)] = G^{-1}H
     $$
     이다.
   - (ii) $p$가 $f$의 비퇴화 임계점인 것은 정확히 $\operatorname{grad}_M f$의 비퇴화 영점일 때이다. 이때 모스 지수가 $\lambda$이면
     $$
     \begin{aligned}
     &\operatorname{ind}_p(\operatorname{grad}_M f) \\
     &\quad = (-1)^\lambda, \\
     &\operatorname{ind}_p(-\operatorname{grad}_M f) \\
     &\quad = (-1)^{m-\lambda}
     \end{aligned}
     $$
     이다.

아래 (2)–(5)에서 $M$은 [[compact-space|콤팩트]]이고 $f$는 모스 함수이다. $f$의 임계점은 유한 개이다. $0 \le \lambda \le m$인 정수 $\lambda$에 대하여 모스 지수가 $\lambda$인 $f$의 임계점의 개수를 $c_\lambda$로 쓴다.

2. (지수로 셈하는 지표합) $f$의 임계점 전체의 집합 위의 합으로, $p$의 모스 지수를 $\lambda(p)$라 하면
   $$
   \begin{aligned}
   I(M) &= \sum_{p} (-1)^{\lambda(p)} \\
   &= c_0 - c_1 + \cdots \\
   &\quad + (-1)^mc_m
   \end{aligned}
   $$
   이다. 따라서 이 수는 $M$ 위의 모스 함수를 고르는 데 따르지 않는다. $m = 0$이면 $I(M) = c_0$은 $M$의 원소의 개수이다.
3. (임계점의 개수)
   - (i) $f$의 임계점의 개수 $c_0 + \cdots + c_m$은 $\lvert I(M) \rvert$ 이상이고, $I(M)$과의 차는 짝수이다.
   - (ii) $m \ge 1$이고 $M \ne \emptyset$이면 $c_0 \ge 1$이고 $c_m \ge 1$이다. 따라서 $f$의 임계점은 적어도 둘이다.
4. (곡면) $m = 2$이면 $c_0 - c_1 + c_2 = I(M)$이다. 여기서 $c_0$은 극소인 임계점, $c_2$는 극대인 임계점의 개수이고, $c_1$은 나머지 임계점의 개수이다.
5. (뒤집기) $-f$도 모스 함수이고, 모스 지수가 $\lambda$인 $-f$의 임계점은 $c_{m-\lambda}$개이다. $m$이 홀수이면 $c_0 - c_1 + \cdots + (-1)^mc_m = 0$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be an $m$-manifold and $f : M \to \mathbb{R}$ smooth.

1. ($M$ need not be compact.) Let $p$ be a critical point of $f$, that is, a zero of $\operatorname{grad}_M f$.
   - (i) If $m \ge 1$, $\psi$ is a local parametrization with $\psi(u) = p$, $H = \operatorname{Hess}(f \circ \psi)(u)$, $G$ is the Gram matrix of the $\partial_i\psi(u)$ and $c$ is $\operatorname{grad}_M f$ transported by $\psi$, then $\det G > 0$ and $[Dc(u)] = G^{-1}H$.
   - (ii) $p$ is a nondegenerate critical point of $f$ if and only if it is a nondegenerate zero of $\operatorname{grad}_M f$. If its Morse index is $\lambda$, then $\operatorname{ind}_p(\operatorname{grad}_M f) = (-1)^\lambda$ and $\operatorname{ind}_p(-\operatorname{grad}_M f) = (-1)^{m-\lambda}$.

In (2)–(5) let $M$ be compact, let $f$ be a Morse function, and let $c_\lambda$ be the number of critical points of Morse index $\lambda$.

2. $I(M) = c_0 - c_1 + \cdots + (-1)^mc_m$. So this number is the same for all Morse functions on $M$. If $m = 0$, then $I(M) = c_0$ is the number of points of $M$.
3. (i) The number of critical points is at least $\lvert I(M) \rvert$ and differs from $I(M)$ by an even number. (ii) If $m \ge 1$ and $M \ne \emptyset$, then $c_0 \ge 1$ and $c_m \ge 1$, so there are at least two critical points.
4. If $m = 2$, then $c_0 - c_1 + c_2 = I(M)$, where $c_0$ counts the local minima, $c_2$ the local maxima, and $c_1$ the remaining critical points.
5. $-f$ is a Morse function with $c_{m-\lambda}$ critical points of index $\lambda$. If $m$ is odd, then $c_0 - c_1 + \cdots + (-1)^mc_m = 0$.
:::

## 직관

작은 행성의 지형도를 만들면서 봉우리, 고개, 움푹한 바닥을 세어 봅시다. 땅을 새로 깎아 봉우리를 하나 더 만들면, 그 봉우리와 이웃 봉우리 사이에 고개도 하나 생깁니다. 바닥을 하나 더 파도 이웃 바닥과의 사이에 고개가 생깁니다. 그래서 봉우리와 바닥의 개수에서 고개의 개수를 뺀 값은 변하지 않습니다. 모스 함수의 임계점을 적은 것이 이런 지도이고, 변하지 않는 그 값이 $I(M)$입니다.

증명은 이 그림을 따라가지 않고 화살표로 바꾸어 셉니다. 점마다 가장 가파르게 올라가는 방향의 화살표가 접그래디언트이고, 임계점은 화살표가 사라지는 곳입니다. 화살표의 지표의 합은 어떤 접벡터장으로 세어도 $I(M)$입니다. 임계점의 근방에서 화살표는 올라가는 방향으로는 멀어지고 내려가는 방향으로는 모여듭니다. 모여드는 방향 하나마다 행렬식의 부호가 한 번 바뀌므로 지표는 $(-1)^\lambda$입니다.

(3)의 (i)과 (ii)는 서로 다른 것을 말합니다. $I(M) = 0$이면 (i)은 짝수 개라는 것만 알려 주지만, (ii)는 그때에도 임계점이 둘은 있다고 말합니다. 영점이 없는 접벡터장을 가진 다양체도 있으므로, 접그래디언트는 접벡터장 가운데 특별한 것입니다.

임계점을 지날 때 다양체의 모양이 어떻게 바뀌는지, 임계점이 둘뿐인 다양체가 무엇인지는 이 항목에 싣지 않습니다.

:::figure{name="morse-functions-and-index-sum" alt="세워 놓은 원환면의 높이 0 아래쪽이 주황으로 칠해져 있고, 그 높이의 준위 곡선은 닫힌 곡선 둘이다. 높이 −3, −1, 1, 3에 임계점이 하나씩 있고 모스 지수는 차례로 0, 1, 1, 2이다."}
원환면을 세우고 높이를 $f$로 삼았습니다. 높이를 올리며 임계점을 지날 때마다 모스 지수를 세어 보면, 꼭대기까지 센 교대합이 $c_0 - c_1 + c_2 = 1 - 2 + 1 = 0$입니다. 지수는 모스 지수를 줄인 말이고, 점선과 속이 빈 점은 면에 가려진 부분입니다.
:::

## 증명

:::idea
매개화로 옮긴 접그래디언트 $c$는 $Gc = (\partial_1(f \circ \psi), \dots, \partial_m(f \circ \psi))$를 만족한다. $c$가 영벡터인 점에서 미분하면 $G$를 미분한 항이 사라져 $G\,[Dc] = H$가 되고, $\det G > 0$이므로 부호는 $\det H$가 정한다. 나머지는 푸앵카레–호프 정리와 셈이다.
:::

:::hint
$G(x)c(x)$의 $i$번째 성분을 $x_j$로 미분한 뒤 $c(u) = 0_{\mathbb{R}^m}$을 넣어 보라.
:::

:::hint
$f$가 최댓값을 갖는 점과 최솟값을 갖는 점이 같은 점일 수 있는가? 그 점의 모스 지수는 얼마인가?
:::

:::proof
**(1).** 모스 함수는 많다의 (1)의 (i)에 의해 $f$의 임계점은 $\operatorname{grad}_M f$의 영점과 같다.

(i) $x \in U$에서 $(i, j)$ 성분이 $\langle \partial_i\psi(x), \partial_j\psi(x) \rangle$인 행렬을 $G(x)$로 쓴다. 모스 함수는 많다의 (1)의 (iv)에 의해 $G(x)$는 양의 정부호이고, 모든 $i$에서
$$
\begin{aligned}
&G_{i,1}(x)c_1(x) + \cdots + G_{i,m}(x)c_m(x) \\
&\quad = \partial_i(f \circ \psi)(x)
\end{aligned}
$$
이다. $\det G = \det G(u) > 0$이고 $G$는 가역이다([[positive-definite-matrix|양의 정부호 행렬]]의 (6)의 (i)). $G_{i,l}$과 $c_l$은 매끄럽다(다양체 위의 매끄러운 접벡터장의 (1)). 양쪽을 $x_j$로 편미분하고 $x = u$로 두면, $\psi(u) = p$가 영점이라 $c(u) = 0_{\mathbb{R}^m}$이므로 $G_{i,l}$을 미분한 항은 모두 $0$이고
$$
\begin{aligned}
&G_{i,1}(u)\,\partial_jc_1(u) + \cdots \\
&\quad + G_{i,m}(u)\,\partial_jc_m(u) \\
&= \partial_j\partial_i(f \circ \psi)(u)
\end{aligned}
$$
이다. 왼쪽은 $G\,[Dc(u)]$의 $(i, j)$ 성분이고 오른쪽은 $H$의 것이므로 $G\,[Dc(u)] = H$이다.

(ii) $m = 0$이면 $p$는 모스 지수가 $0$인 비퇴화 임계점이고, 두 접벡터장의 비퇴화 영점이며 지표는 모두 $1$이다(다양체 위의 매끄러운 접벡터장의 (3)의 (iv)). $m \ge 1$이라 하자. (i)과 [[determinant-of-product|곱의 행렬식]]에 의해 $\det G \cdot \det Dc(u) = \det H$이고 $\det G > 0$이므로, $\det Dc(u)$와 $\det H$는 부호가 같거나 둘 다 $0$이다. 다양체 위의 매끄러운 접벡터장의 (3)의 (iii)에 의해 $p$가 비퇴화 영점인 것은 정확히 $\det Dc(u) \ne 0$일 때이고, 이것은 $H$가 가역이라는 것과 같다. 이때 $\operatorname{ind}_p(\operatorname{grad}_M f)$는 $\det H$의 부호이고, 비퇴화 임계점과 모스 지수의 (3)에 의해 $(-1)^\lambda$이다. 다양체 위의 매끄러운 접벡터장의 (8)에 의해
$$
\begin{aligned}
&\operatorname{ind}_p(-\operatorname{grad}_M f) \\
&\quad = (-1)^m(-1)^\lambda = (-1)^{m-\lambda}
\end{aligned}
$$
이다.

**(2).** 임계점이 유한 개인 것은 비퇴화 임계점과 모스 지수의 (5)이다. $\operatorname{grad}_M f$는 매끄러운 접벡터장이고 그 영점은 $f$의 임계점이므로 유한 개이다. 지표의 합은 벡터장에 따르지 않는다의 (2)와 (1)의 (ii)에 의해
$$
\begin{aligned}
I(M) &= \sum_p \operatorname{ind}_p(\operatorname{grad}_M f) \\
&= \sum_p (-1)^{\lambda(p)}
\end{aligned}
$$
이다. 모스 지수가 같은 임계점끼리 묶으면 둘째 식이 된다. $m = 0$이면 $M$의 모든 점이 모스 지수 $0$인 임계점이다.

**(3).** (i) $1$과 $-1$의 합의 절댓값은 항의 개수를 넘지 않으므로 (2)에서 앞의 주장이 나온다. 또
$$
\begin{aligned}
&(c_0 + \cdots + c_m) - I(M) \\
&\quad = \sum_p \bigl(1 - (-1)^{\lambda(p)}\bigr)
\end{aligned}
$$
이고 각 항은 $0$이거나 $2$이다.

(ii) $M$은 공집합이 아닌 콤팩트공간이고 $f$는 연속이므로 $f$가 최댓값을 갖는 점 $p$와 최솟값을 갖는 점 $q$가 있다([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)). [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (8)에 의해 두 점은 $f$의 임계점이고, $f$가 모스 함수이므로 비퇴화이다. 비퇴화 임계점과 모스 지수의 (6)에 의해 $p$의 모스 지수는 $m$, $q$의 모스 지수는 $0$이다. $m \ge 1$이므로 $m \ne 0$이고 $p \ne q$이다. $f$가 상수함수여서 두 점을 같게 잡을 수 있는 경우는 생기지 않는다. $m \ge 1$이고 $M \ne \emptyset$이면 상수함수는 모든 점에서 헤세 행렬이 영행렬이므로 모스 함수가 아니다.

**(4).** (2)에서 $m = 2$로 둔 것이다. 모스 지수가 $0$인 것과 $2$인 것이 각각 극소와 극대인 임계점이라는 것은 비퇴화 임계점과 모스 지수의 (6)이다.

**(5).** 비퇴화 임계점과 모스 지수의 (7)의 (i)에 의해 $-f$의 비퇴화 임계점은 $f$의 것과 같고, $f$에서 모스 지수가 $\lambda$이면 $-f$에서 $m - \lambda$이다. 임계점도 같으므로 $-f$는 모스 함수이고 앞의 주장이 나온다. $-f$에 (2)를 쓰면
$$
\begin{aligned}
I(M) &= \sum_p (-1)^{m-\lambda(p)} \\
&= (-1)^m\sum_p (-1)^{\lambda(p)} \\
&= (-1)^mI(M)
\end{aligned}
$$
이다. $m$이 홀수이면 $2I(M) = 0$이므로 $I(M) = 0$이고, (2)에 의해 이것이 주장의 합이다.
:::

(5)의 끝은 [[index-sums-of-manifolds|지표합의 계산]]의 (2), 곧 홀수 차원에서 지표합이 $0$이라는 것을 모스 함수로 다시 얻은 것입니다.

## 예시와 반례

:::example[구면 위의 봉우리와 고개]
$M$이 $\mathbb{S}^2$와 미분동형이면 $I(M) = 2$이므로([[index-sums-of-manifolds|지표합의 계산]]의 (1)) $M$ 위의 어떤 모스 함수에서도 $c_1 = c_0 + c_2 - 2$입니다. 지구의 표면을 바다 밑까지 매끄러운 구면으로 보고 높이가 모스 함수라고 하면, 봉우리가 $5$개이고 움푹한 바닥이 $3$개일 때 고개는 정확히 $6$개입니다.
:::

:::example[원과 닫힌 곡선]
$M$이 콤팩트 $1$차원 다양체이면 (5)에 의해 $c_0 = c_1$입니다. 모스 지수가 $0$이면 극소, $1$이면 극대이므로, 모스 함수의 극대인 점과 극소인 점의 개수가 같습니다. 원 위를 한 바퀴 돌며 높이를 보면 올라가다 내려가기로 바뀌는 곳과 내려가다 올라가기로 바뀌는 곳이 번갈아 나온다는 것과 같은 말입니다.
:::

:::counterexample[콤팩트가 아니면 합이 함수에 따라 달라진다]
$\mathbb{R}^2$ 위에서 $\lVert x \rVert^2$은 $0_{\mathbb{R}^2}$에서만 임계점을 갖고 그 모스 지수는 $0$이므로 교대합이 $1$입니다. $x_1$은 임계점이 없는 모스 함수이고 교대합이 $0$입니다. $x_1x_2$는 $0_{\mathbb{R}^2}$에서만 임계점을 갖고 헤세 행렬의 행렬식이 $-1$이므로 모스 지수가 $1$이고 교대합이 $-1$입니다. (1)은 세 함수에 모두 성립하지만, (2)와 (3)의 결론은 콤팩트라는 가정에서 나옵니다.
:::

## 확인 질문

:::check[원환면 $T$ 위에는 영점이 없는 매끄러운 접벡터장이 있다. 임계점이 없는 매끄러운 함수도 있는가?]
없습니다. $x$에서의 값이 $(-x_2, x_1, 0)$인 것이 영점이 없는 접벡터장입니다. 그러나 임계점이 없는 함수는 모스 함수인데, (3)의 (ii)에 의해 $T$ 위의 모스 함수에는 임계점이 적어도 둘 있습니다. 따라서 영점이 없는 접벡터장은 어떤 함수의 접그래디언트도 아닙니다. 함수가 최댓값을 갖는 자리에서 접그래디언트는 반드시 영벡터이기 때문입니다.
:::

:::check[서로 만나지 않게 놓은 원환면 둘의 합집합 위의 모스 함수에는 임계점이 적어도 몇 개 있는가?]
$T$와 $T$를 $10e_3$만큼 옮긴 것의 합집합이라 합시다. 각 원환면은 합집합에서 열린집합이므로 함수를 각각에 제한해도 모스 함수입니다. 원환면의 지표합은 $0$이므로([[index-sums-of-manifolds|지표합의 계산]]의 (4)) 각각에서 $c_1 = c_0 + c_2$이고, $c_0 \ge 1$, $c_2 \ge 1$이므로 $c_1 \ge 2$입니다. 원환면 하나에 적어도 넷, 모두 합해 적어도 여덟입니다. 합집합 전체에 (3)을 바로 쓰면 적어도 둘이라는 것만 나옵니다.
:::

---
title: 여러 변수의 중심극한정리
title_en: The Central Limit Theorem in Several Variables
aliases: [다차원 중심극한정리, 다변량 중심극한정리, 카이제곱 누적함수, multivariate central limit theorem, multidimensional central limit theorem, chi-squared cumulative distribution function]
kind: theorem
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: "성분마다 평균이 0 이고 분산이 1 이며 서로 다른 성분이 상관없는 벡터를 서로 독립으로 n 번 뽑아 더하고 √n 으로 나눈다. 이 벡터가 집합 A 에 들 확률은, 경계가 영집합인 모든 A 에서 표준정규 밀도의 곱으로 잰 확률로 수렴한다. 한 변수의 중심극한정리를 모든 방향에 쓰고 여러 변수의 삼각다항식으로 이어서 증명한다. 노름의 제곱은 카이제곱분포의 누적함수로 분포수렴한다."
requires: [discrete-probability-space, random-variable-and-its-distribution, independent-random-variables, variance, cumulative-distribution-function, convergence-in-distribution, standard-normal-cumulative-function, standard-inner-product, euclidean-metric-on-rn, normal-distribution, probability-density-on-an-open-set, expectation-with-respect-to-a-density, chi-squared-distribution, central-limit-theorem, real-number-arithmetic, order-properties-of-reals, linearity-of-expectation, integral-on-an-open-set, gamma-and-beta-densities, density-of-a-statistic, expectation-from-distribution, expectation-of-product-of-independent, covariance-and-correlation, trigonometric-approximation-in-several-variables, limit-of-sum-and-product, convergence-in-distribution-by-test-functions, continuity-of-maps-into-rn, composition-of-continuous-maps, distance-to-a-set, boundary-closure-and-cluster-points, decreasing-limits-of-integrals, expectation]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "6.3절 The Central Limit Theorem, Theorem 6.14 (p.46)과 그 증명 (p.47)"
    checked: original
    note: "출처 Theorem 6.14 는 공분산행렬이 Σ 인 독립 표본의 평균에 대한 여러 변수의 중심극한정리를 크라메르–월드의 판정법과 함께 적고, 벡터의 특성함수와 여러 변수의 레비 연속성 정리로 증명한다. 모든 방향에서 한 변수의 중심극한정리를 쓰는 것은 출처와 같다. 이 항목은 특성함수 대신 여러 변수의 실삼각다항식으로 시험함수를 어림하고, 공분산행렬이 단위행렬인 경우만 진술한다. (1)의 누적함수와 (4)의 사건에 대한 꼴은 이 사이트의 밀도와 사건의 정의에 맞추어 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 분산이 있다는 것은 [[variance|분산]]의 것이고, "자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$, $\mathbb{E}_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이다. 연속인 누적분포함수와 분포수렴은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이고, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. $\mathbb{R}^d$에는 [[standard-inner-product|표준내적]]과 그 노름, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $d$와 $k$는 자연수이다.

**두 가지 확률.** $\mathbb{R}^d$ 위의 밀도 $\varphi^{(d)}(z) = (2\pi)^{-d/2}e^{-\lVert z \rVert^2/2}$은 [[normal-distribution|정규분포]]의 것이다. $P$와 $\mathbb{E}$는 이 밀도에 관한 확률과 기댓값이고, $\mathbb{R}^d$의 사건은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것, 곧 경계가 상자마다 영집합인 집합이다. 기댓값은 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이다. $P_n$과 $\mathbb{E}_n$은 이산 확률공간의 것이고 합으로 정해지며, $P$와 $\mathbb{E}$는 적분으로 정해진다.

**카이제곱 누적함수.** 실수 $x$에 대하여 $x > 0$이면 $G_k(x)$를 $\{t \in (0, \infty) : t \le x\}$의 밀도 $\gamma_{k/2,1/2}$에 관한 확률로, $x \le 0$이면 $G_k(x) = 0$으로 정한다. $\gamma_{k/2,1/2}$은 [[chi-squared-distribution|카이제곱분포]] $\chi^2_k$의 밀도이다. 함수 $G_k : \mathbb{R} \to \mathbb{R}$를 자유도가 $k$인 **카이제곱 누적함수**(chi-squared cumulative distribution function)라 한다.

**표준화된 벡터의 합.** $(T, \nu)$가 이산 확률공간이고 $\xi = (\xi_1, \dots, \xi_d) : T \to \mathbb{R}^d$가 함수라 하자. $(T, \nu)$ 위의 기댓값을 $\mathbb{E}_\nu$로 쓰고, 모든 $\xi_i$의 분산이 있으며 모든 $i$, $j$에서
$$
\begin{gathered}
\mathbb{E}_\nu(\xi_i) = 0, \\
\mathbb{E}_\nu(\xi_i^2) = 1, \\
\mathbb{E}_\nu(\xi_i\xi_j) = 0 \quad (i \ne j)
\end{gathered}
$$
이라 하자. 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 함수 $X_{n,1}, \dots, X_{n,n} : \Omega_n \to T$가 정해져 있고, 이들은 서로 독립이며 모두 $(T, \nu)$를 따른다고 하자.
$$
Y_n = \frac{1}{\sqrt{n}}\sum_{j=1}^{n} \xi(X_{n,j})
$$
로 두고, $Y_n : \Omega_n \to \mathbb{R}^d$의 $i$번째 성분을 $Y_{n,i}$로 쓴다.

다음이 성립한다.

1. (카이제곱 누적함수) $G_k$는 연속인 누적분포함수이고 $[0, \infty)$에서 순증가하며, $(0, \infty)$에서 $(0, 1)$로의 전단사이다. 통계량 $S : U \to (0, \infty)$가 $U$ 위의 밀도 $p$에 관해 $\chi^2_k$를 따르면 모든 실수 $x$에서 $P_p(S \le x) = G_k(x)$이다. $x \ge 0$이면 $G_2(x) = 1 - e^{-x/2}$이다.
2. (적률과 방향) 모든 $n$에서 $\mathbb{E}_n(Y_{n,i}) = 0$, $\mathbb{E}_n(Y_{n,i}^2) = 1$이고 $i \ne j$이면 $\mathbb{E}_n(Y_{n,i}Y_{n,j}) = 0$이다. 따라서 $\mathbb{E}_n(\lVert Y_n \rVert^2) = d$이다. $u \in \mathbb{R}^d$가 영벡터가 아니면 확률변수 $\langle Y_n, u \rangle/\lVert u \rVert$는 $\Phi$로 분포수렴한다.
3. (시험함수) 유계인 연속함수 $h : \mathbb{R}^d \to \mathbb{R}$마다 $n$번째 항이 $\mathbb{E}_n(h(Y_n))$인 수열은 $\mathbb{E}(h)$로 수렴한다.
4. (사건의 확률) $\mathbb{R}^d$의 사건 $A$마다
   $$
   \lim_{n \to \infty} P_n(Y_n \in A) = P(A)
   $$
   이다. 특히 $A$는 닫힌 상자여도 되고, 유한 개의 반공간 $\{z : \langle z, u \rangle \le c\}$($u \ne 0$)의 교집합이어도 된다.
5. (노름의 제곱) $\lVert Y_n \rVert^2$은 $G_d$로 분포수렴한다. 곧 모든 실수 $x$에서 $n$번째 항이 $P_n(\lVert Y_n \rVert^2 \le x)$인 수열은 $G_d(x)$로 수렴한다.
6. (그런 확률공간이 있다) 자연수 $n$마다 $(\Omega_n, m_n)$을 $(T, \nu)$ $n$개의 곱 확률공간으로, $X_{n,j}$를 그 $j$번째 좌표 함수로 두면 위의 가정이 성립한다.
:::

:::english
Let $\xi$ be an $\mathbb{R}^d$-valued function on a discrete probability space $(T, \nu)$ whose components have mean $0$, variance $1$ and are pairwise uncorrelated. For each $n$ let $X_{n,1}, \dots, X_{n,n}$ be independent with law $(T, \nu)$, and put $Y_n = n^{-1/2}\sum_{j} \xi(X_{n,j})$. Then $\mathbb{E}_n(h(Y_n))$ converges to the integral of $h$ against the standard normal density $\varphi^{(d)}$ for every bounded continuous $h$, and $P_n(Y_n \in A)$ converges to the $\varphi^{(d)}$-probability of $A$ for every set $A$ whose boundary is a null set in each closed box. In particular $\lVert Y_n \rVert^2$ converges in distribution to the chi-squared distribution with $d$ degrees of freedom.
:::

## 직관

동서로 한 걸음, 남북으로 한 걸음을 무작위로 되풀이하는 사람의 위치를 생각합시다. 동서 방향만 보면 한 변수의 [[central-limit-theorem|중심극한정리]]가 종 모양의 분포를 줍니다. 남북 방향도 그렇고, 북동쪽처럼 비스듬한 방향에서 보아도 그렇습니다. 이 정리는 모든 방향의 그림자가 종 모양이면 위치 전체도 평면 위의 종 모양 언덕 $\varphi^{(2)}$을 따라 퍼진다고 말합니다.

그림자에서 전체를 되살리는 도구가 삼각다항식입니다. $\cos\langle y, u \rangle$는 $u$ 방향의 그림자만 알면 값이 정해지는 함수입니다. 그래서 이런 함수의 평균은 한 변수의 정리로 극한을 구할 수 있습니다. 그런데 연속함수는 큰 상자 위에서 이런 함수의 일차결합으로 얼마든지 가깝게 어림됩니다. 상자 밖이 걱정이지만, $Y_n$의 길이의 제곱의 평균이 $n$과 관계없이 $d$이므로 $Y_n$이 멀리 가는 일은 드뭅니다.

서로 다른 성분은 상관없기만 하면 되고 독립일 필요는 없습니다. 극한에서는 상관없는 것이 독립으로 바뀝니다. $\varphi^{(d)}$은 한 변수의 밀도의 곱이기 때문입니다.

(4)의 $A$에 조건이 붙는 까닭도 있습니다. $Y_n$은 $n$마다 셀 수 있는 개수의 점에만 놓이고, 극한은 넓게 퍼진 밀도입니다. 점들을 골라 담은 이상한 집합이라면 두 확률이 전혀 다를 수 있습니다. 경계가 얇은 집합은 조금 부풀리거나 줄여도 확률이 거의 그대로라서 이런 일이 생기지 않습니다.

## 증명

:::idea
영벡터가 아닌 $u$마다 $\langle \xi, u \rangle/\lVert u \rVert$는 평균이 $0$, 분산이 $1$이므로 한 변수의 중심극한정리를 쓸 수 있고, $\cos\langle Y_n, u \rangle$와 $\sin\langle Y_n, u \rangle$의 기댓값의 극한이 나온다. 실삼각다항식으로 넓힌 뒤, 상자 밖에서 $0$인 연속함수를 어림한다. 어림의 오차는 상자 밖에서 $\lVert y \rVert^2/L^2$의 상수배로 누르고, 이것의 기댓값은 양쪽에서 모두 $d/L^2$의 상수배이다. 사건 $A$는 $\operatorname{dist}(y, A)$로 만든 연속함수로 위에서 누르고, 여집합에 같은 일을 해 아래에서 누른다.
:::

:::hint
$\cos\langle Y_n, u \rangle$는 확률변수 $\langle Y_n, u \rangle/\lVert u \rVert$에 어떤 한 변수의 유계인 연속함수를 합성한 것인가요?
:::

:::hint
어떤 성분의 절댓값이 $L$보다 크면 $1 < \lVert y \rVert^2/L^2$입니다. 상자 밖의 오차를 이 함수로 누르면, 확률이 아니라 기댓값만으로 어림할 수 있습니다.
:::

:::hint
$h_m(y) = \max(0, 1 - m\operatorname{dist}(y, A))$는 $m$이 커질 때 $A$의 폐포의 지시함수로 줄어듭니다. 폐포는 $A$보다 얼마나 큰가요?
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다. 이산 확률공간 위에서 유계인 함수는 기댓값이 있고([[linearity-of-expectation|기댓값의 선형성]]의 (4)), $\mathbb{R}^d$ 위의 유계인 연속함수도 $\varphi^{(d)}$에 관한 기댓값이 있다([[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (ii)와 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (1)의 (iv)).

**1의 증명.** [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (3)에 의해 $\gamma_{k/2,1/2}$은 $(0, \infty)$ 위의 밀도이고 연속이며 모든 값이 양수이다. [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (9)의 (ii)와 (iii)에 의해 $G_k$는 $(0, \infty)$에서 연속이고, $(0, \infty)$에서 $(0, 1)$로의 순증가하는 전단사이다. $x \le 0$에서 값이 $0$이므로 $G_k$는 $\mathbb{R}$에서 단조증가이고 $[0, \infty)$에서 순증가한다. $\varepsilon > 0$이라 하자. 같은 (ii)에 의해 $a, b \in (0, \infty)$가 있어 $0 < x < a$이면 $G_k(x) < \varepsilon$이고 $b \le x$이면 $1 - \varepsilon < G_k(x) \le 1$이다. 앞의 것에서 $G_k$는 $0$에서 연속이고, 뒤의 것에서 $\infty$에서 $1$로 수렴한다. $-\infty$에서 $0$으로 수렴하는 것은 값이 $0$이기 때문이다. 그러므로 $G_k$는 연속인 누적분포함수이다.

$S$가 $p$에 관해 $\chi^2_k$를 따른다고 하자. $x > 0$이면 [[density-of-a-statistic|연속인 통계량의 밀도]]의 (7)의 (i)에 의해 $P_p(S \le x) = G_k(x)$이고, $x \le 0$이면 $\{S \le x\} = \emptyset$이므로 두 값이 $0$이다.

$\chi^2_2$의 밀도는 $\gamma_{1,1/2}$이다. $(0, \infty)$의 항등사상은 $(0, \infty)$ 위의 밀도 $\gamma_{1,1/2}$에 관해 $\gamma_{1,1/2}$을 밀도로 가지므로([[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (3)의 (ii)), [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (5)에 의해 $x \ge 0$에서 $1 - G_2(x) = e^{-x/2}$이다.

**2의 증명.** $n$과 $i$를 정하고 $1 \le r \le n$에 대하여 $\xi_i(X_{n,r})$를 생각한다. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)에 의해, $\psi$가 $\xi_i$, $\xi_i^2$, $\xi_i\xi_j$ 가운데 하나이면 $\psi(X_{n,r})$의 기댓값이 있고 그 값은 $\mathbb{E}_\nu(\psi)$이다. 따라서 [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (5)에 의해 $\mathbb{E}_n(Y_{n,i}) = 0$이다. $r \ne s$이면 $X_{n,r}$와 $X_{n,s}$가 독립이므로 $\xi_i(X_{n,r})$와 $\xi_j(X_{n,s})$도 독립이고([[independent-random-variables|독립인 확률변수]]의 (4)의 (i)과 (2)의 (ii)), [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)에 의해 그 곱의 기댓값은 $0$이다. 그러므로
$$
\begin{aligned}
&\mathbb{E}_n(Y_{n,i}Y_{n,j}) \\
&= \frac1n\sum_{r=1}^{n}\sum_{s=1}^{n} \mathbb{E}_n\bigl(\xi_i(X_{n,r})\,\xi_j(X_{n,s})\bigr) \\
&= \frac1n\sum_{r=1}^{n} \mathbb{E}_\nu(\xi_i\xi_j) = \mathbb{E}_\nu(\xi_i\xi_j)
\end{aligned}
$$
이다. $i = j$이면 $1$이고 $i \ne j$이면 $0$이다. $\lVert Y_n \rVert^2 = \sum_{i=1}^{d} Y_{n,i}^2$이므로 $\mathbb{E}_n(\lVert Y_n \rVert^2) = d$이다.

$u \ne 0$이라 하고 $g(t) = \langle \xi(t), u \rangle/\lVert u \rVert$로 정한 $g : T \to \mathbb{R}$를 $(T, \nu)$ 위의 확률변수로 본다. 분산이 있는 확률변수의 일차결합이므로 분산이 있고([[covariance-and-correlation|공분산과 상관계수]]의 (1)의 (ii)), $\mathbb{E}_\nu(g) = 0$이며
$$
\begin{aligned}
\mathbb{E}_\nu(g^2) &= \frac{1}{\lVert u \rVert^2}\sum_{i=1}^{d}\sum_{j=1}^{d} u_iu_j\,\mathbb{E}_\nu(\xi_i\xi_j) \\
&= \frac{1}{\lVert u \rVert^2}\sum_{i=1}^{d} u_i^2 = 1
\end{aligned}
$$
이다. 곧 $g$의 분산은 $1$이다. $g$의 분포를 $(g(T), \nu')$이라 하자. $X_{n,r}$는 $T$의 항등함수와 같은 분포를 가지므로, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (6)과 (5)의 (i)에 의해 $g(X_{n,r})$는 $(g(T), \nu')$을 따른다. $g(X_{n,1}), \dots, g(X_{n,n})$은 서로 독립이다([[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)). [[variance|분산]]의 (5)의 (iii)에 의해 $(g(T), \nu')$은 [[central-limit-theorem|중심극한정리]]의 가정을 $\mu = 0$, $v = 1$로 만족한다. 그 정리의 표준화한 합은
$$
\frac{1}{\sqrt{n}}\sum_{r=1}^{n} g(X_{n,r}) = \frac{\langle Y_n, u \rangle}{\lVert u \rVert}
$$
이므로, 그 정리의 (1)에 의해 이것은 $\Phi$로 분포수렴한다.

**3의 증명.** *극한의 둘째 적률.* $z$에서의 값이 $z_i$인 함수는 $z$와 표준기저의 $i$번째 벡터의 내적이다. [[normal-distribution|정규분포]]의 (3)의 (ii)를 $U = \mathbb{R}^d$, $Z(z) = z$에 쓰면 이 함수는 $N(0, 1)$을 따르고, 그 (1)에 의해 평균이 $0$이고 분산이 $1$이다. 그러므로 $\mathbb{E}(z_i^2) = 1$이고 $\mathbb{E}(\lVert z \rVert^2) = d$이다. (2)와 합치면 함수 $\lVert \cdot \rVert^2$의 기댓값은 $Y_n$으로 재어도 $\varphi^{(d)}$으로 재어도 $d$이다.

*실삼각다항식.* $L > 0$이고 $h$가 주기가 $2L$인 $d$변수 실삼각다항식이면 결론이 성립한다. [[trigonometric-approximation-in-several-variables|여러 변수의 삼각다항식에 의한 고른 근사]]의 (2)에 의해 $h$는 $\cos\langle y, u \rangle$, $\sin\langle y, u \rangle$($u \in \mathbb{R}^d$) 꼴의 함수의 유한 일차결합이므로, 양쪽 기댓값의 선형성과 [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 이 두 함수만 보면 된다. $u = 0$이면 두 함수는 상수이고 결론은 자명하다. $u \ne 0$이라 하고 $c(x) = \cos(\lVert u \rVert x)$로 두자. $c : \mathbb{R} \to \mathbb{R}$는 유계인 연속함수이고 $\cos\langle Y_n, u \rangle = c\bigl(\langle Y_n, u \rangle/\lVert u \rVert\bigr)$이므로, (2)와 [[convergence-in-distribution-by-test-functions|시험함수로 보는 분포수렴]]의 (1)에 의해 그 기댓값은 $\int c\varphi$로 수렴한다. 한편 $z$를 $\langle z, u \rangle/\lVert u \rVert$로 보내는 함수는 $\varphi$를 밀도로 가지므로([[normal-distribution|정규분포]]의 (3)의 (ii)), [[density-of-a-statistic|연속인 통계량의 밀도]]의 (2)에 의해 $\mathbb{E}(\cos\langle z, u \rangle)$은 $c$의 밀도 $\varphi$에 관한 기댓값과 같다. 이것은 [[integral-on-an-open-set|열린집합 위의 적분]]의 (9)의 (iii)에 의해 이상적분 $\int c\varphi$이다. 사인도 $c(x) = \sin(\lVert u \rVert x)$로 두면 같다.

*상자 밖에서 $0$인 함수.* $A > 0$이고 $h$가 연속이며 $|y_i| > A$인 $i$가 있는 모든 $y$에서 $h(y) = 0$이라 하자. $\varepsilon > 0$이라 하고 $H$를 $|h|$의 최댓값이라 하자. $L > A$를 $(H + \varepsilon)d/L^2 \le \varepsilon$이 되도록 크게 잡는다. [[trigonometric-approximation-in-several-variables|여러 변수의 삼각다항식에 의한 고른 근사]]의 (3)이 주는 실삼각다항식을 $Q$라 하면, $\mathbb{R}^d$의 모든 점 $y$에서
$$
\begin{aligned}
&|h(y) - Q(y)| \\
&\quad \le \varepsilon + (H + \varepsilon)\frac{\lVert y \rVert^2}{L^2}
\end{aligned}
$$
이다. 모든 $|y_i|$가 $L$ 이하이면 그 (i)에 의해 왼쪽이 $\varepsilon$보다 작고, $|y_i| > L$인 $i$가 있으면 $\lVert y \rVert \ge |y_i| > L$이므로 그 (iii)에 의해 왼쪽은 $H + \varepsilon \le (H + \varepsilon)\lVert y \rVert^2/L^2$ 이하이기 때문이다. 이 부등식에 $y = Y_n$을 넣어 기댓값을 잡으면
$$
|\mathbb{E}_n(h(Y_n)) - \mathbb{E}_n(Q(Y_n))| \le 2\varepsilon
$$
이고, $\varphi^{(d)}$에 관한 기댓값을 잡으면 $|\mathbb{E}(h) - \mathbb{E}(Q)| \le 2\varepsilon$이다. 앞 단계에 의해 충분히 큰 모든 $n$에서 $|\mathbb{E}_n(Q(Y_n)) - \mathbb{E}(Q)| \le \varepsilon$이므로 그런 $n$에서 $|\mathbb{E}_n(h(Y_n)) - \mathbb{E}(h)| \le 5\varepsilon$이다. $\varepsilon$은 임의의 양수이므로 결론이 성립한다.

*일반의 유계인 연속함수.* 모든 $y$에서 $|h(y)| \le B$라 하고($B \ge 0$) $\varepsilon > 0$이라 하자. $A > 0$을 $Bd/A^2 \le \varepsilon$이 되도록 잡고
$$
\kappa(y) = \max\bigl(0, \min(1, 2 - \lVert y \rVert/A)\bigr)
$$
로 둔다. 두 수의 최대와 최소는 합, 차, 절댓값으로 쓸 수 있으므로 $\kappa$는 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)) $0 \le \kappa \le 1$이다. $\lVert y \rVert \le A$이면 $\kappa(y) = 1$이고, $\lVert y \rVert > A$이면 $1 < \lVert y \rVert^2/A^2$이므로 모든 $y$에서
$$
|h(y) - h(y)\kappa(y)| \le \frac{B\lVert y \rVert^2}{A^2}
$$
이다. 양쪽의 기댓값을 잡으면 $h$와 $h\kappa$의 기댓값의 차는 $Y_n$으로 재어도 $\varphi^{(d)}$으로 재어도 $Bd/A^2 \le \varepsilon$ 이하이다. $|y_i| > 2A$인 $i$가 있으면 $\lVert y \rVert > 2A$이므로 $h\kappa$의 값은 $0$이다. 앞 단계에 의해 충분히 큰 모든 $n$에서 $|\mathbb{E}_n((h\kappa)(Y_n)) - \mathbb{E}(h\kappa)| \le \varepsilon$이고, 그런 $n$에서 $|\mathbb{E}_n(h(Y_n)) - \mathbb{E}(h)| \le 3\varepsilon$이다.

**4의 증명.** 먼저 모든 사건 $A$와 $\varepsilon > 0$에 대하여, 충분히 큰 모든 $n$에서
$$
P_n(Y_n \in A) \le P(A) + \varepsilon
$$
임을 보인다. $A = \emptyset$이면 양쪽의 확률이 $0$이다. $A \ne \emptyset$이라 하고 자연수 $m$마다
$$
h_m(y) = \max\bigl(0, 1 - m\operatorname{dist}(y, A)\bigr)
$$
로 둔다. $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이고 그 (3)에 의해 연속이므로 $h_m$은 연속이며, $0 \le h_{m+1} \le h_m \le 1$이다. 그 (4)에 의해 $y \in \overline{A}$이면 모든 $m$에서 $h_m(y) = 1$이고, $y \notin \overline{A}$이면 $\operatorname{dist}(y, A) > 0$이므로 충분히 큰 모든 $m$에서 $h_m(y) = 0$이다. 곧 $h_m$은 모든 점에서 $\chi_{\overline{A}}$로 수렴한다.

$\overline{A}$가 사건이고 $P(\overline{A}) = P(A)$임을 본다. [[boundary-closure-and-cluster-points|경계·폐포·집적점의 관계]]의 (5)에 의해 $\overline{A} = A \cup \partial A$이다. 그 (4)와 (6)에 의해 $\partial A$는 닫힌집합이고 $\partial(\partial A) \subseteq \partial A$이다. $A$가 사건이므로 $\partial A$는 상자마다 영집합이고, 따라서 $\partial(\partial A)$도 그렇다. [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (2)와 (3)의 (i)에 의해 $\partial A$와 $\overline{A}$는 사건이고, (5)에 의해 $P(\partial A) = 0$이며 $P(A) \le P(\overline{A}) \le P(A) + P(\partial A) = P(A)$이다.

함수 $h_m\varphi^{(d)}$은 $m$에 관해 단조감소이고 모든 점에서 $\chi_{\overline{A}}\,\varphi^{(d)}$으로 수렴하며, 이 함수들은 모두 상자마다 적분가능하고 $0$ 이상 $\varphi^{(d)}$ 이하이므로 절대적분가능하다. [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (3)의 (ii)에 의해 $\mathbb{E}(h_m)$은 $P(\overline{A}) = P(A)$로 수렴한다. $\mathbb{E}(h_m) \le P(A) + \varepsilon/2$인 $m$을 하나 정하자. $A$ 위에서 $h_m = 1$이므로 $\chi_A \le h_m$이고
$$
\begin{aligned}
P_n(Y_n \in A) &= \mathbb{E}_n(\chi_A(Y_n)) \\
&\le \mathbb{E}_n(h_m(Y_n))
\end{aligned}
$$
이다([[expectation|기댓값]]의 (4)). (3)에 의해 오른쪽은 $\mathbb{E}(h_m)$으로 수렴하므로 충분히 큰 모든 $n$에서 $\mathbb{E}(h_m) + \varepsilon/2 \le P(A) + \varepsilon$ 이하이다.

이제 $A$의 여집합 $A^c = \mathbb{R}^d - A$도 사건이고 $P(A^c) = 1 - P(A)$이다. 위의 것을 $A^c$에 쓰면 충분히 큰 모든 $n$에서 $1 - P_n(Y_n \in A) \le 1 - P(A) + \varepsilon$, 곧 $P(A) - \varepsilon \le P_n(Y_n \in A)$이다. 두 부등식에서 결론이 나온다.

닫힌 상자가 사건이라는 것은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (3)의 (ii)이고, 반공간과 그 유한 교집합이 사건이라는 것은 그 (4)의 (ii)와 (3)의 (i)이다.

**5의 증명.** (1)에 의해 $G_d$는 연속인 누적분포함수이다. 실수 $x$에 대하여 $A_x = \{y \in \mathbb{R}^d : \lVert y \rVert^2 \le x\}$로 두면 $\{\lVert Y_n \rVert^2 \le x\} = \{Y_n \in A_x\}$이므로, (4)에 의해 $A_x$가 사건이고 $P(A_x) = G_d(x)$임을 보이면 된다. $x < 0$이면 $A_x = \emptyset$이고, $x = 0$이면 $A_x = \{0\}$은 퇴화 닫힌 상자이므로 사건이고 확률이 $0$이다. $x > 0$이라 하자. [[chi-squared-distribution|카이제곱분포]]의 (3)을 $U = \mathbb{R}^d$, $Z(y) = y$에 쓰면 $\{0\}$은 $\mathbb{R}^d$에서 뺄 수 있는 집합이고, $\lVert y \rVert^2$은 $\mathbb{R}^d - \{0\}$에서 $\chi^2_d$를 따른다. (1)과 [[density-of-a-statistic|연속인 통계량의 밀도]]의 (7)의 (i)에 의해 $A_x - \{0\}$은 $\mathbb{R}^d - \{0\}$의 사건이고, $\varphi^{(d)}$을 제한한 밀도에 관한 확률이 $G_d(x)$이다. [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (8)의 (i)에 의해 $A_x$는 $\mathbb{R}^d$의 사건이고 $P(A_x) = G_d(x)$이다.

**6의 증명.** [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)이다.
:::

## 예시와 반례

:::example[평면의 격자를 걷기]
평면의 원점에서 출발해 매번 네 방향 $(\pm 1, 0)$, $(0, \pm 1)$ 가운데 하나로 같은 확률 $\tfrac14$씩 한 걸음 갑니다. 걸음 $s = (s_1, s_2)$는 $\mathbb{E}(s_i) = 0$, $\mathbb{E}(s_i^2) = \tfrac12$, $\mathbb{E}(s_1s_2) = 0$이므로 $\xi(s) = \sqrt{2}\,s$로 두면 가정이 성립합니다. $n$걸음 뒤의 위치를 $S_n$이라 하면 $Y_n = \sqrt{2/n}\,S_n$입니다. $r > 0$일 때 (5)와 $G_2(x) = 1 - e^{-x/2}$에 의해
$$
\begin{aligned}
&P_n\bigl(\lVert S_n \rVert \le r\sqrt{n}\bigr) \\
&\quad = P_n\bigl(\lVert Y_n \rVert^2 \le 2r^2\bigr) \\
&\quad \to 1 - e^{-r^2}
\end{aligned}
$$
입니다. $r = 1$이면 극한은 약 $0.632$입니다. $n = 100$일 때 $\lVert S_{100} \rVert \le 10$일 확률을 직접 더하면 약 $0.640$입니다.
:::

:::example[상관없지만 독립이 아닌 성분]
$t$가 $-1$, $0$, $1$을 확률 $\tfrac13$씩으로 갖는다고 하고
$$
\xi(t) = \Bigl(\sqrt{\tfrac32}\,t,\ \tfrac{1}{\sqrt{2}}(3t^2 - 2)\Bigr)
$$
로 둡니다. $\mathbb{E}(t) = \mathbb{E}(t^3) = 0$이고 $\mathbb{E}(t^2) = \tfrac23$이므로 두 성분의 평균은 $0$, 곱의 평균도 $0$입니다. 제곱의 평균은 $\tfrac32 \cdot \tfrac23 = 1$과 $\tfrac12 \cdot \tfrac{1 + 4 + 1}{3} = 1$입니다. 첫째 성분이 $0$이면 둘째 성분은 반드시 $-\sqrt{2}$이므로 둘은 독립이 아닙니다. 그래도 정리를 쓸 수 있고, 사분면 $\{z : z_1 \le 0,\ z_2 \le 0\}$은 두 반공간의 교집합이므로 $P_n(Y_{n,1} \le 0,\ Y_{n,2} \le 0)$은 $\tfrac12 \cdot \tfrac12 = \tfrac14$로 수렴합니다.
:::

:::example[공분산이 단위행렬이 아닐 때]
$a$와 $b$가 서로 독립이고 각각 $\pm 1$을 확률 $\tfrac12$씩으로 가질 때 벡터 $\eta = (a, a + b)$를 $n$번 뽑아 더해 $\sqrt{n}$으로 나눈 것을 $V_n$이라 합시다. $\mathbb{E}(\eta_2^2) = 2$이고 $\mathbb{E}(\eta_1\eta_2) = 1$이라 가정이 성립하지 않습니다. 그러나 $\xi = (\eta_1, \eta_2 - \eta_1) = (a, b)$는 가정을 만족합니다. $V_n = (Y_{n,1}, Y_{n,1} + Y_{n,2})$이므로 $V_n$에 대한 물음은 $Y_n$에 대한 물음으로 바뀝니다. 예컨대 둘째 성분이 $c$ 이하일 확률은 $\{z : z_1 + z_2 \le c\}$의 확률로 수렴하고, $(z_1 + z_2)/\sqrt{2}$가 $N(0, 1)$을 따르므로 이 값은 $\Phi(c/\sqrt{2})$입니다.
:::

:::counterexample[사건이 아닌 집합에서는 (4)를 쓸 수 없다]
$d = 1$이고 $\xi$가 $\pm 1$을 확률 $\tfrac12$씩으로 갖는다고 합시다. $Y_n$의 값은 정수를 $\sqrt{n}$으로 나눈 수입니다. 정수 $m$과 자연수 $n$으로 $m/\sqrt{n}$ 꼴로 쓰이는 수 전체의 집합을 $A$라 하면 모든 $n$에서 $P_n(Y_n \in A) = 1$입니다. 그런데 $A$는 셀 수 있는 집합이라 $\mathbb{R}$의 영집합입니다. $A$와 그 여집합이 길이가 양수인 모든 구간과 만나므로 $\partial A = \mathbb{R}$이고, $A$는 사건이 아니어서 $P(A)$가 정해지지 않습니다. 영집합이라고 해서 확률이 $0$으로 가는 것이 아닙니다.
:::

## 확인 질문

:::check[$d = 1$이면 이 정리는 무엇을 말하는가?]
(2)는 평균이 $0$이고 분산이 $1$인 경우의 한 변수의 중심극한정리이고, (3)은 그것을 시험함수로 쓴 꼴입니다. (4)는 구간뿐 아니라 경계가 영집합인 모든 집합으로 넓힌 것입니다. (5)에서는 $x \ge 0$일 때 $P_n(Y_n^2 \le x) = P_n(-\sqrt{x} \le Y_n \le \sqrt{x})$가 $\Phi(\sqrt{x}) - \Phi(-\sqrt{x})$로 수렴하므로 $G_1(x) = 2\Phi(\sqrt{x}) - 1$입니다.
:::

:::check[증명에서 $\mathbb{E}_n(\lVert Y_n \rVert^2) = d$는 어디에 쓰였는가?]
상자 밖의 오차를 누르는 데 쓰였습니다. 실삼각다항식은 주기함수여서 상자 밖에서는 $h$와 가깝지 않습니다. 그 오차를 $\lVert y \rVert^2/L^2$의 상수배로 누르면, 기댓값이 $n$과 관계없이 $d/L^2$의 상수배가 되어 $L$을 크게 잡아 줄일 수 있습니다. 둘째 적률이 $n$에 따라 커진다면 이 어림은 쓸 수 없습니다.
:::
